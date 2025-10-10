import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Search, User, Building, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onNavigate?: (page: string) => void;
  user?: {name: string, type: 'candidate' | 'employer'} | null;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const megaMenuRef = useRef(null);

  const handleLoginClick = () => {
    setIsDropdownOpen(false);
    if (onNavigate) {
      onNavigate('login');
    }
  };

  const handleRegisterClick = () => {
    setIsDropdownOpen(false);
    if (onNavigate) {
      onNavigate('register');
    }
  };

  const handleEmployerLoginClick = () => {
    setIsDropdownOpen(false);
    if (onNavigate) {
      onNavigate('employer-login');
    }
  };

  const handleEmployersClick = () => {
    if (onNavigate) {
      onNavigate('employers');
    }
  };

  const handleFindJobsClick = () => {
    if (onNavigate) {
      // Check if user is logged in
      if (user) {
        // User is logged in, go directly to job listings
        onNavigate('job-listings');
      } else {
        // User not logged in, show registration flow
        onNavigate('register');
      }
    }
  };

  const handleCompaniesClick = () => {
    if (onNavigate) {
      // Check if user is logged in
      if (user) {
        // User is logged in, go directly to companies
        onNavigate('companies');
      } else {
        // User not logged in, show registration flow
        onNavigate('register');
      }
    }
  };

  const handleCareerResourcesClick = () => {
    if (onNavigate) {
      // Check if user is logged in
      if (user) {
        // User is logged in, go directly to career resources
        onNavigate('career-resources');
      } else {
        // User not logged in, show registration flow
        onNavigate('register');
      }
    }
  };





  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => onNavigate && onNavigate('home')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg shadow-lg text-2xl font-bold hover:from-blue-700 hover:to-blue-800 transition-colors cursor-pointer"
            >
              Trinitejobs
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            <button onClick={handleFindJobsClick} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Find Jobs
            </button>
            <button onClick={handleCompaniesClick} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Companies
            </button>
            <button onClick={handleCareerResourcesClick} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Career Resources
            </button>
            <div className="relative" ref={megaMenuRef}>
              <button 
                onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Why Trinity
              </button>
              {isMegaMenuOpen && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-screen max-w-6xl bg-white rounded-2xl shadow-2xl border border-gray-100 z-50">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-0 p-8">
                    {/* Column 1 - About Trinity */}
                    <div className="p-6">
                      <div className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">ABOUT TRINITY</div>
                      <h3 className="text-2xl font-bold text-blue-700 mb-4">Why Trinity Solutions?</h3>
                      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                        Because we don't just deliver services — we solve real problems. We bring together people, process, and purpose to create tech that works, scales, and drives impact. <span className="text-blue-600 font-semibold">Data-smart. AI-driven. Human-focused.</span> Trusted across 4 countries. Agile like a startup, reliable like an enterprise.
                      </p>
                      
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                          </div>
                          <span className="text-gray-700 text-sm">Global Presence in 4+ Continent</span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                          </div>
                          <span className="text-gray-700 text-sm">Data-smart. AI-driven. Human-focused</span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                          </div>
                          <span className="text-gray-700 text-sm">Proven track record from staffing to software to enterprise AI</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Column 2 - Technology Partners */}
                    <div className="p-6 border-l border-r border-gray-100">
                      <div className="text-sm font-semibold text-purple-600 uppercase tracking-wide mb-3">TECHNOLOGY PARTNERS</div>
                      <h3 className="text-2xl font-bold text-blue-700 mb-6">Trusted Partnerships</h3>
                      
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <img src="./images/Amazon.png" alt="AWS" className="w-8 h-8 object-contain" />
                            <span className="text-gray-700 font-medium">AWS</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <img src="./images/azure.png" alt="Azure" className="w-8 h-8 object-contain" />
                            <span className="text-gray-700 font-medium">Azure</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <img src="./images/databricks.jpeg" alt="Databricks" className="w-8 h-8 object-contain rounded" />
                            <span className="text-gray-700 font-medium">Databricks</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <img src="./images/l&t.jpeg" alt="L&T" className="w-8 h-8 object-contain rounded" />
                            <span className="text-gray-700 font-medium">L&T</span>
                          </div>
                        </div>
                      </div>

                    </div>
                    
                    {/* Column 3 - Our Impact */}
                    <div className="p-6">
                      <div className="text-sm font-semibold text-green-600 uppercase tracking-wide mb-3">OUR IMPACT</div>
                      <h3 className="text-2xl font-bold text-blue-700 mb-6">Measurable Results</h3>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 text-white relative overflow-hidden">
                          <div className="text-2xl font-bold">100+</div>
                          <div className="text-xs opacity-80">Projects Delivered</div>
                          <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full"></div>
                        </div>
                        
                        <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl p-4 text-white relative overflow-hidden">
                          <div className="text-2xl font-bold">25+ Years</div>
                          <div className="text-xs opacity-80">Experience</div>
                          <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full"></div>
                        </div>
                        
                        <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl p-4 text-white relative overflow-hidden">
                          <div className="text-2xl font-bold">100+ Years</div>
                          <div className="text-xs opacity-80">Combined Experience</div>
                          <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full"></div>
                        </div>
                        
                        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-4 text-white relative overflow-hidden">
                          <div className="text-2xl font-bold">50+</div>
                          <div className="text-xs opacity-80">Data Experts</div>
                          <div className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-6">
            <button onClick={handleEmployersClick} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              For Employers
            </button>
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>{user.name}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <button 
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onNavigate && onNavigate('dashboard');
                      }} 
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      Dashboard
                    </button>
                    <button onClick={onLogout} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Login/Register</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <button onClick={handleLoginClick} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                      Login
                    </button>
                    <button onClick={handleRegisterClick} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                      Register
                    </button>
                    <button onClick={handleEmployerLoginClick} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                      Employer Login
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex-shrink-0">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="space-y-4">
              <button onClick={handleFindJobsClick} className="block text-left text-gray-700 hover:text-blue-600 font-medium">
                Find Jobs
              </button>
              <button onClick={handleCompaniesClick} className="block text-left text-gray-700 hover:text-blue-600 font-medium">
                Companies
              </button>
              <button onClick={handleCareerResourcesClick} className="block text-left text-gray-700 hover:text-blue-600 font-medium">
                Career Resources
              </button>
              <button onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)} className="block text-left text-gray-700 hover:text-blue-600 font-medium">
                Why Trinity
              </button>
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <button onClick={handleEmployersClick} className="block text-left text-gray-700 hover:text-blue-600 font-medium">
                  For Employers
                </button>
                <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium">
                  <User className="w-4 h-4" />
                  <span>Login/Register</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;