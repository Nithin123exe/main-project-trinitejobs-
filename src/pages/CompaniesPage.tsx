import React, { useState } from 'react';
import { ArrowLeft, Search, MapPin, Users, Star, Building, Globe } from 'lucide-react';

const CompaniesPage = ({ onNavigate }: { onNavigate?: (page: string) => void }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const companies = [
    {
      id: 1,
      name: "TechCorp Inc.",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      industry: "Software Development",
      location: "San Francisco, CA",
      employees: "1,000-5,000",
      rating: 4.5,
      openJobs: 12,
      description: "Leading technology company focused on innovative software solutions and AI development.",
      website: "techcorp.com"
    },
    {
      id: 2,
      name: "DataFlow Solutions",
      logo: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=100&h=100&fit=crop",
      industry: "Data Analytics",
      location: "New York, NY",
      employees: "500-1,000",
      rating: 4.3,
      openJobs: 8,
      description: "Transforming businesses through advanced data analytics and machine learning solutions.",
      website: "dataflow.com"
    },
    {
      id: 3,
      name: "CloudTech",
      logo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&h=100&fit=crop",
      industry: "Cloud Computing",
      location: "Seattle, WA",
      employees: "2,000-10,000",
      rating: 4.7,
      openJobs: 15,
      description: "Cloud infrastructure and services provider helping businesses scale globally.",
      website: "cloudtech.com"
    },
    {
      id: 4,
      name: "StartupXYZ",
      logo: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=100&h=100&fit=crop",
      industry: "Fintech",
      location: "Austin, TX",
      employees: "50-200",
      rating: 4.2,
      openJobs: 5,
      description: "Revolutionary fintech startup disrupting traditional banking with innovative solutions.",
      website: "startupxyz.com"
    },
    {
      id: 5,
      name: "AI Innovations",
      logo: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop",
      industry: "Artificial Intelligence",
      location: "Boston, MA",
      employees: "200-500",
      rating: 4.6,
      openJobs: 10,
      description: "Pioneering AI research and development for next-generation intelligent systems.",
      website: "aiinnovations.com"
    },
    {
      id: 6,
      name: "CyberSecure",
      logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&h=100&fit=crop",
      industry: "Cybersecurity",
      location: "Remote",
      employees: "100-500",
      rating: 4.4,
      openJobs: 7,
      description: "Protecting businesses from cyber threats with cutting-edge security solutions.",
      website: "cybersecure.com"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => onNavigate && onNavigate('home')}
              className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to home
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Companies</h1>
            <div></div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search companies, industries, or locations"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2">
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Company Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <p className="text-gray-600">{companies.length} companies found</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div key={company.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start space-x-4 mb-4">
                <img 
                  src={company.logo} 
                  alt={company.name}
                  className="w-16 h-16 rounded-lg object-cover border border-gray-200"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                    {company.name}
                  </h3>
                  <p className="text-sm text-gray-600">{company.industry}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{company.rating}</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {company.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{company.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{company.employees} employees</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Globe className="w-4 h-4" />
                  <span>{company.website}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-sm text-blue-600 font-medium">
                  {company.openJobs} open positions
                </span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompaniesPage;