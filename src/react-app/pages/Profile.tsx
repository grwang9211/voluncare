import { useState, useEffect } from 'react';
import { User, Edit, Check, X } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import Header from '@/react-app/components/Header';
import VolunteerForm from '@/react-app/components/VolunteerForm';
import { Volunteer, CreateVolunteer } from '@/shared/types';

export default function Profile() {
  const { user } = useAuth();
  const [volunteer, setVolunteer] = useState<Volunteer | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadVolunteerProfile();
  }, []);

  const loadVolunteerProfile = async () => {
    try {
      const response = await fetch('/api/volunteers');
      if (response.ok) {
        const volunteers = await response.json();
        // Find volunteer profile for current user
        const userVolunteer = volunteers.find((v: Volunteer) => v.user_id === user?.id);
        setVolunteer(userVolunteer || null);
      }
    } catch (error) {
      console.error('Failed to load volunteer profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async (formData: CreateVolunteer) => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/volunteers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const newVolunteer = await response.json();
        setVolunteer(newVolunteer);
        setIsEditing(false);
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to save profile');
      }
    } catch (error) {
      console.error('Failed to save profile:', error);
      alert('Failed to save profile');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Volunteer Profile</h1>
          <p className="text-lg text-gray-600">
            {volunteer 
              ? 'Manage your volunteer profile and preferences' 
              : 'Create your volunteer profile to start applying for opportunities'
            }
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8">
          {!volunteer ? (
            <div className="text-center mb-8">
              <div className="flex items-center justify-center w-20 h-20 bg-purple-100 rounded-full mx-auto mb-6">
                <User className="w-10 h-10 text-purple-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Welcome to VolunCare!</h2>
              <p className="text-gray-600 mb-8">
                Let's create your volunteer profile so you can start making a difference in your community.
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full">
                  <User className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">{volunteer.name}</h2>
                  <p className="text-gray-600">{volunteer.email}</p>
                </div>
              </div>
              
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          )}

          {isEditing || !volunteer ? (
            <div>
              {volunteer && (
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Edit Your Profile</h3>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                </div>
              )}
              
              <VolunteerForm
                onSubmit={handleSaveProfile}
                initialData={volunteer || undefined}
                isLoading={isSaving}
              />
            </div>
          ) : (
            <div className="space-y-6">
              {volunteer.bio && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">About</h3>
                  <p className="text-gray-900">{volunteer.bio}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {volunteer.phone && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Phone</h3>
                    <p className="text-gray-900">{volunteer.phone}</p>
                  </div>
                )}

                {volunteer.location && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Location</h3>
                    <p className="text-gray-900">{volunteer.location}</p>
                  </div>
                )}
              </div>

              {volunteer.skills && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Skills & Experience</h3>
                  <p className="text-gray-900">{volunteer.skills}</p>
                </div>
              )}

              {volunteer.availability && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Availability</h3>
                  <p className="text-gray-900">{volunteer.availability}</p>
                </div>
              )}

              <div className="pt-6 border-t">
                <div className="flex items-center text-sm text-gray-500">
                  <Check className="w-4 h-4 mr-2 text-green-600" />
                  <span>Profile created on {new Date(volunteer.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {volunteer && !isEditing && (
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Make a Difference?</h3>
            <p className="text-gray-600 mb-4">
              Browse volunteer opportunities that match your skills and availability.
            </p>
            <a
              href="/events"
              className="inline-flex items-center bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Browse Events
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
