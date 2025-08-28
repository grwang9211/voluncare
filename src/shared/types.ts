import z from "zod";

export const VolunteerSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  bio: z.string().optional(),
  skills: z.string().optional(),
  availability: z.string().optional(),
  location: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const EventSchema = z.object({
  id: z.number(),
  organizer_user_id: z.string(),
  title: z.string(),
  description: z.string(),
  location: z.string(),
  event_date: z.string(),
  duration_hours: z.number().optional(),
  volunteers_needed: z.number(),
  skills_required: z.string().optional(),
  organizer_name: z.string(),
  organizer_email: z.string().email(),
  organizer_phone: z.string().optional(),
  is_active: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const VolunteerApplicationSchema = z.object({
  id: z.number(),
  volunteer_id: z.number(),
  event_id: z.number(),
  status: z.enum(['pending', 'accepted', 'rejected']),
  message: z.string().optional(),
  applied_at: z.string(),
  updated_at: z.string(),
});

export const CreateVolunteerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  bio: z.string().optional(),
  skills: z.string().optional(),
  availability: z.string().optional(),
  location: z.string().optional(),
});

export const CreateEventSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Location is required"),
  event_date: z.string().min(1, "Event date is required"),
  duration_hours: z.number().min(1).optional(),
  volunteers_needed: z.number().min(1, "Number of volunteers needed is required"),
  skills_required: z.string().optional(),
  organizer_name: z.string().min(1, "Organizer name is required"),
  organizer_email: z.string().email("Valid organizer email is required"),
  organizer_phone: z.string().optional(),
});

export const CreateApplicationSchema = z.object({
  event_id: z.number(),
  message: z.string().optional(),
});

export type Volunteer = z.infer<typeof VolunteerSchema>;
export type Event = z.infer<typeof EventSchema>;
export type VolunteerApplication = z.infer<typeof VolunteerApplicationSchema>;
export type CreateVolunteer = z.infer<typeof CreateVolunteerSchema>;
export type CreateEvent = z.infer<typeof CreateEventSchema>;
export type CreateApplication = z.infer<typeof CreateApplicationSchema>;
