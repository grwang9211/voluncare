import { Heart, Menu, Plus, User, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useAuth } from '@getmocha/users-service/react';

export default function Header() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <Link to="/" className="text-xl font-bold text-gray-900">
              VolunCare
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/events" 
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/events' 
                  ? 'text-purple-600' 
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Browse Events
            </Link>
            <Link 
              to="/create-event" 
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/create-event' 
                  ? 'text-purple-600' 
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Create Event
            </Link>
            <Link 
              to="/profile" 
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/profile' 
                  ? 'text-purple-600' 
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Profile
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link 
                  to="/create-event"
                  className="hidden sm:flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Event</span>
                </Link>
                
                <Link 
                  to="/profile"
                  className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <User className="w-5 h-5 text-gray-600" />
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4 text-gray-600" />
                </button>
              </>
            ) : (
              <Link 
                to="/login"
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
              >
                Sign In
              </Link>
            )}

            <button className="md:hidden flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
