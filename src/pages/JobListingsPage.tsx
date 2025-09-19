import React, { useState } from 'react';
import { ArrowLeft, Search, MapPin, Filter, Briefcase, Clock, DollarSign } from 'lucide-react';

const JobListingsPage = ({ onNavigate }: { onNavigate?: (page: string) => void }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  const jobs = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "Remote",
      salary: "$120k - $180k",
      type: "Full-time",
      posted: "2 days ago",
      skills: ["React", "TypeScript", "Node.js"],
      description: "We're looking for a senior frontend developer to join our growing team..."
    },
    {
      id: 2,
      title: "AI Engineer",
      company: "DataFlow Solutions",
      location: "San Francisco, CA",
      salary: "$140k - $200k",
      type: "Full-time",
      posted: "1 day ago",
      skills: ["Python", "TensorFlow", "Machine Learning"],
      description: "Join our AI team to build cutting-edge machine learning solutions..."
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "New York, NY",
      salary: "$100k - $150k",
      type: "Full-time",
      posted: "3 days ago",
      skills: ["JavaScript", "React", "Express"],
      description: "Help us build the next generation of web applications..."
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "CloudTech",
      location: "Remote",
      salary: "$110k - $160k",
      type: "Full-time",
      posted: "1 week ago",
      skills: ["AWS", "Docker", "Kubernetes"],
      description: "Manage and optimize our cloud infrastructure..."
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
            <h1 className="text-3xl font-bold text-gray-900">Job Listings</h1>
            <div></div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Job title, skills, or company"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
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

      {/* Job Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">{jobs.length} jobs found</p>
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 border border-gray-300 px-4 py-2 rounded-lg">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        <div className="space-y-6">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                      {job.title}
                    </h3>
                    <span className="text-sm text-gray-500 ml-4">{job.posted}</span>
                  </div>
                  
                  <p className="text-lg text-blue-600 font-medium mb-2">{job.company}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{job.type}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{job.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 lg:mt-0 lg:ml-6">
                  <button className="w-full lg:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobListingsPage;