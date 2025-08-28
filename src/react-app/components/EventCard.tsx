import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { Event } from '@/shared/types';

interface EventCardProps {
  event: Event;
  onApply?: (eventId: number) => void;
  showApplyButton?: boolean;
}

export default function EventCard({ event, onApply, showApplyButton = true }: EventCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
        <p className="text-gray-600 leading-relaxed">{event.description}</p>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-3 text-purple-600" />
          <span>{formatDate(event.event_date)} at {formatTime(event.event_date)}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-3 text-purple-600" />
          <span>{event.location}</span>
        </div>

        {event.duration_hours && (
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-3 text-purple-600" />
            <span>{event.duration_hours} hour{event.duration_hours !== 1 ? 's' : ''}</span>
          </div>
        )}

        <div className="flex items-center text-sm text-gray-600">
          <Users className="w-4 h-4 mr-3 text-purple-600" />
          <span>{event.volunteers_needed} volunteer{event.volunteers_needed !== 1 ? 's' : ''} needed</span>
        </div>
      </div>

      {event.skills_required && (
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Skills Required:</h4>
          <p className="text-sm text-gray-600">{event.skills_required}</p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-900">{event.organizer_name}</p>
          <p className="text-xs text-gray-500">{event.organizer_email}</p>
        </div>
        
        {showApplyButton && onApply && (
          <button
            onClick={() => onApply(event.id)}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Apply Now
          </button>
        )}
      </div>
    </div>
  );
}
