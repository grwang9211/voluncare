import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Heart, Users, Calendar, ArrowRight, Star } from 'lucide-react';
import Header from '@/react-app/components/Header';
import { Event } from '@/shared/types';
export default function Home() {
  const [featuredEvents, setFeaturedEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const loadFeaturedEvents = async () => {
      try {
        const response = await fetch('/api/events');
        if (response.ok) {
          const events = await response.json();
          setFeaturedEvents(events.slice(0, 3)); // Show first 3 events as featured
        }
      } catch (error) {
        console.error('Failed to load featured events:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadFeaturedEvents();
  }, []);
  return <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Connect Hearts, 
Change Lives</h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              VolunCare brings together passionate volunteers and meaningful community events. 
              Find your perfect volunteer opportunity or create events that make a difference.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/events" className="flex items-center space-x-2 bg-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <span>Find Volunteer Opportunities</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link to="/create-event" className="flex items-center space-x-2 bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold border-2 border-purple-600 hover:bg-purple-50 transition-all duration-200">
                <span>Create an Event</span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-gradient-to-tr from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How VolunCare Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform makes it easy to connect volunteers with meaningful opportunities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-purple-50 to-white border border-purple-100">
              <div className="flex items-center justify-center w-16 h-16 bg-purple-600 rounded-2xl mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Create Your Profile</h3>
              <p className="text-gray-600">
                Tell us about your skills, interests, and availability to get matched with relevant opportunities.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-pink-50 to-white border border-pink-100">
              <div className="flex items-center justify-center w-16 h-16 bg-pink-600 rounded-2xl mx-auto mb-6">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Browse Events</h3>
              <p className="text-gray-600">
                Discover volunteer opportunities that match your passion and schedule in your local community.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-blue-50 to-white border border-blue-100">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Make a Difference</h3>
              <p className="text-gray-600">
                Apply to events that inspire you and start making a positive impact in your community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      {!isLoading && featuredEvents.length > 0 && <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Featured Opportunities
              </h2>
              <p className="text-lg text-gray-600">
                Start making a difference today with these upcoming events
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {featuredEvents.map(event => <div key={event.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="mb-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium text-yellow-600">Featured</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3">{event.description}</p>
                  </div>
                  
                  <div className="text-sm text-gray-500 mb-4">
                    <div className="flex items-center mb-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(event.event_date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {event.volunteers_needed} volunteers needed
                    </div>
                  </div>
                  
                  <Link to="/events" className="inline-flex items-center text-purple-600 font-medium hover:text-purple-700 transition-colors">
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>)}
            </div>
            
            <div className="text-center">
              <Link to="/events" className="inline-flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors">
                <span>View All Events</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-purple-100 mb-10">
            Join thousands of volunteers who are already changing lives in their communities.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/profile" className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg">
              Create Your Profile
            </Link>
            
            <Link to="/events" className="bg-purple-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-purple-800 transition-colors border-2 border-purple-400">
              Browse Events
            </Link>
          </div>
        </div>
      </section>
    </div>;
}