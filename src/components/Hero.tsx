import { useEffect, useState } from "react";
import { Search, MapPin } from "lucide-react";

interface HeroProps {
  onNavigate?: (page: string) => void;
  user?: {name: string, type: 'candidate' | 'employer'} | null;
  onShowNotification?: (notification: {type: 'success' | 'error' | 'info', message: string}) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, user, onShowNotification }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    // Auto-show popup after 3 seconds when website loads
    const timer = setTimeout(() => {
      const popup = document.getElementById('messagePopup');
      if (popup) {
        popup.classList.remove('hidden');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        {/* TOP SECTION → HERO CONTENT */}
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            AI Skills. Bigger Chances.{" "}
            <span className="text-blue-600">Better Jobs.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
            Showcase your AI expertise with Trinitejob — where the most
            sought-after skills give you the edge in the industry.
          </p>
        </div>

        {/* LEFT CORNER PHOTOS */}
        <div className="absolute top-24 left-4 lg:left-8">
          <div className="flex flex-col items-center space-y-8">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-white hover:scale-110 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Profile 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2 bg-white px-2 py-1 rounded-lg shadow-md border text-xs font-medium text-center">
                Match with ideal job
              </div>
            </div>
            <div className="flex flex-col items-center ml-16">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-xl border-4 border-white hover:scale-110 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Profile 3"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2 bg-white px-2 py-1 rounded-lg shadow-md border text-xs font-medium text-center">
                Career advice
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-white hover:scale-110 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/3182743/pexels-photo-3182743.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Profile 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2 bg-white px-2 py-1 rounded-lg shadow-md border text-xs font-medium text-center">
                Connect to teams
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CORNER PHOTO */}
        <div className="absolute top-1/2 right-4 lg:right-8 transform -translate-y-1/2">
          <div className="flex flex-col items-center">
            <div className="w-36 h-36 rounded-full overflow-hidden shadow-xl border-4 border-white hover:scale-110 transition-transform duration-300">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Profile 4"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-2 bg-white px-2 py-1 rounded-lg shadow-md border text-xs font-medium text-center">
              Find opportunities
            </div>
          </div>
        </div>

        {/* MAIN CONTENT → SEARCH & CTA */}
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Job Search */}
          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-5 text-center">
              Start your <span className="text-blue-600">job search</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                <input
                  type="text"
                  placeholder="Job title, skills or company"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button 
                onClick={() => {
                  if (onNavigate) {
                    if (user) {
                      // User is logged in, go to job listings with search parameters
                      onNavigate('job-listings', { searchTerm, location });
                    } else {
                      // User not logged in, show registration flow
                      onNavigate('register');
                    }
                  }
                }}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition whitespace-nowrap shadow-lg"
              >
                Search Jobs
              </button>
            </div>
          </div>

          {/* Employer Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between shadow-lg gap-4">
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-semibold text-white mb-1">
                Looking to hire tech talent
              </h3>
              <p className="text-white/90 text-base">
                Find a solution to fit your needs.
              </p>
            </div>
            <button 
              onClick={() => {
                if (user?.type === 'employer') {
                  // Employer clicking - go to employer features
                  if (onNavigate) {
                    onNavigate('employers');
                  }
                } else if (user?.type === 'candidate') {
                  // Candidate clicking employer button - show notification
                  if (onShowNotification) {
                    onShowNotification({
                      type: 'info',
                      message: 'You are logged in as a candidate. Please logout and login as an employer to access hiring features.'
                    });
                  }
                } else {
                  // Not logged in - show registration
                  if (onNavigate) {
                    onNavigate('register');
                  }
                }
              }}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition shadow-md"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* MESSAGE ICON - Bottom Right */}
        <div className="fixed bottom-6 right-6">
          <button 
            className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-full shadow-2xl p-3 hover:scale-110 transition-transform duration-300 group"
            onClick={() => document.getElementById('messagePopup')?.classList.toggle('hidden')}
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          </button>
          
          {/* EXPANDED MESSAGE */}
          <div id="messagePopup" className="hidden absolute bottom-16 right-0 bg-white rounded-xl shadow-2xl p-3 w-56 border animate-bounce">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-blue-600">Trinitejob</h4>
              <button 
                className="text-gray-400 hover:text-gray-600 text-sm"
                onClick={() => document.getElementById('messagePopup')?.classList.add('hidden')}
              >×</button>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">Hi there 👋</p>
              <p className="text-xs text-gray-600">How can we help?</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

