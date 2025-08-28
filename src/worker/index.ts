import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { cors } from "hono/cors";
import { getCookie, setCookie } from "hono/cookie";
import {
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { 
  CreateVolunteerSchema, 
  CreateEventSchema, 
  CreateApplicationSchema
} from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

app.use('*', cors());

// Auth endpoints
app.get('/api/oauth/google/redirect_url', async (c) => {
  const redirectUrl = await getOAuthRedirectUrl('google', {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get('/api/logout', async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === 'string') {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    sameSite: 'none',
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// Volunteers endpoints
app.get('/api/volunteers', async (c) => {
  const volunteers = await c.env.DB.prepare('SELECT * FROM volunteers ORDER BY created_at DESC').all();
  return c.json(volunteers.results);
});

app.post('/api/volunteers', authMiddleware, zValidator('json', CreateVolunteerSchema), async (c) => {
  const data = c.req.valid('json');
  const user = c.get('user');
  const userId = user!.id;
  
  const result = await c.env.DB.prepare(`
    INSERT INTO volunteers (user_id, name, email, phone, bio, skills, availability, location)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    userId,
    data.name,
    data.email,
    data.phone || null,
    data.bio || null,
    data.skills || null,
    data.availability || null,
    data.location || null
  ).run();

  if (result.success) {
    const volunteer = await c.env.DB.prepare('SELECT * FROM volunteers WHERE id = ?')
      .bind(result.meta.last_row_id).first();
    return c.json(volunteer);
  }
  
  return c.json({ error: 'Failed to create volunteer profile' }, 500);
});

// Events endpoints
app.get('/api/events', async (c) => {
  const events = await c.env.DB.prepare(`
    SELECT * FROM events 
    WHERE is_active = 1 AND event_date >= datetime('now') 
    ORDER BY event_date ASC
  `).all();
  return c.json(events.results);
});

app.post('/api/events', authMiddleware, zValidator('json', CreateEventSchema), async (c) => {
  const data = c.req.valid('json');
  const user = c.get('user');
  const userId = user!.id;
  
  const result = await c.env.DB.prepare(`
    INSERT INTO events (
      organizer_user_id, title, description, location, event_date, 
      duration_hours, volunteers_needed, skills_required, 
      organizer_name, organizer_email, organizer_phone
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    userId,
    data.title,
    data.description,
    data.location,
    data.event_date,
    data.duration_hours || null,
    data.volunteers_needed,
    data.skills_required || null,
    data.organizer_name,
    data.organizer_email,
    data.organizer_phone || null
  ).run();

  if (result.success) {
    const event = await c.env.DB.prepare('SELECT * FROM events WHERE id = ?')
      .bind(result.meta.last_row_id).first();
    return c.json(event);
  }
  
  return c.json({ error: 'Failed to create event' }, 500);
});

// Applications endpoints
app.get('/api/applications', async (c) => {
  const applications = await c.env.DB.prepare(`
    SELECT va.*, v.name as volunteer_name, e.title as event_title
    FROM volunteer_applications va
    JOIN volunteers v ON va.volunteer_id = v.id
    JOIN events e ON va.event_id = e.id
    ORDER BY va.applied_at DESC
  `).all();
  return c.json(applications.results);
});

app.post('/api/applications', authMiddleware, zValidator('json', CreateApplicationSchema), async (c) => {
  const data = c.req.valid('json');
  const user = c.get('user');
  const userId = user!.id;
  
  // Get volunteer profile for this user
  const volunteer = await c.env.DB.prepare('SELECT * FROM volunteers WHERE user_id = ?')
    .bind(userId).first();
    
  if (!volunteer) {
    return c.json({ error: 'Volunteer profile required to apply' }, 400);
  }

  // Check if already applied
  const existing = await c.env.DB.prepare(`
    SELECT * FROM volunteer_applications 
    WHERE volunteer_id = ? AND event_id = ?
  `).bind(volunteer.id, data.event_id).first();
  
  if (existing) {
    return c.json({ error: 'Already applied to this event' }, 400);
  }

  const result = await c.env.DB.prepare(`
    INSERT INTO volunteer_applications (volunteer_id, event_id, message)
    VALUES (?, ?, ?)
  `).bind(
    volunteer.id,
    data.event_id,
    data.message || null
  ).run();

  if (result.success) {
    const application = await c.env.DB.prepare(`
      SELECT va.*, v.name as volunteer_name, e.title as event_title
      FROM volunteer_applications va
      JOIN volunteers v ON va.volunteer_id = v.id
      JOIN events e ON va.event_id = e.id
      WHERE va.id = ?
    `).bind(result.meta.last_row_id).first();
    return c.json(application);
  }
  
  return c.json({ error: 'Failed to submit application' }, 500);
});

export default app;
