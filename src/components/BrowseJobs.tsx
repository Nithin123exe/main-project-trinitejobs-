import React from 'react';
import { Search, Code, Database, Shield, BarChart3, Settings, Gamepad2, HelpCircle } from 'lucide-react';

interface BrowseJobsProps {
  onNavigate?: (page: string, filter?: string, filterType?: string) => void;
  user?: {name: string, type: 'candidate' | 'employer'} | null;
  onShowNotification?: (notification: {type: 'success' | 'error' | 'info', message: string}) => void;
}

const BrowseJobs: React.FC<BrowseJobsProps> = ({ onNavigate, user, onShowNotification }) => {
  const jobTitles = [
    { icon: Code, title: ".NET Developer", count: "1.2k", bgImage: "./images/net%20developer.jpg" },
    { icon: BarChart3, title: "Business Analyst", count: "890", bgImage: "./images/businessanalys.jpg" },
    { icon: Shield, title: "Cyber Security Analyst", count: "567", bgImage: "./images/cybersecurity.jpg" },
    { icon: Database, title: "Data Scientist", count: "2.1k", bgImage: "./images/data%20scientist.jpg" },
    { icon: Settings, title: "DevOps Engineer", count: "945", bgImage: "./images/devopsengineer.jpg" },
    { icon: Code, title: "Full Stack Developer", count: "3.4k", bgImage: "./images/fullstackdeveloper.jpg" },
    { icon: Gamepad2, title: "Game Developer", count: "234", bgImage: "./images/gamedeveloper.jpg" },
    { icon: HelpCircle, title: "IT Support", count: "678", bgImage: "./images/itsupport.jpg" }
  ];

  const skills = [
    "Apache Kafka", "AI", "Big Data", "Machine Learning", 
    "ETL", "MongoDB", "React", "TypeScript"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Browse Jobs by Title, Skill, or Role
          </h2>
          <p className="text-xl text-gray-600">
            Explore thousands of opportunities tailored for tech professionals
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-8 mb-12 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gray-300">
          <div className="flex items-center space-x-4 mb-6 bg-white rounded-xl p-4 border-2 border-gray-300 hover:border-blue-400 transition-all duration-300 shadow-md hover:shadow-lg">
            <Search className="w-6 h-6 text-gray-400" />
            <input
              type="text"
              placeholder="Search for jobs, skills, or companies..."
              className="flex-1 bg-transparent border-none outline-none text-lg placeholder-gray-500"
            />
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Search
            </button>
          </div>
        </div>
        
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Popular Job Titles</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {jobTitles.map((job, index) => {
              const backgroundPatterns = [
                'bg-gradient-to-br from-blue-50 via-white to-purple-50',
                'bg-gradient-to-br from-green-50 via-white to-blue-50',
                'bg-gradient-to-br from-purple-50 via-white to-pink-50',
                'bg-gradient-to-br from-orange-50 via-white to-red-50',
                'bg-gradient-to-br from-teal-50 via-white to-cyan-50',
                'bg-gradient-to-br from-indigo-50 via-white to-blue-50',
                'bg-gradient-to-br from-pink-50 via-white to-rose-50',
                'bg-gradient-to-br from-yellow-50 via-white to-orange-50'
              ];
              return (
                <div 
                  key={index} 
                  onClick={() => {
                    if (user?.type === 'candidate') {
                      // Candidate is logged in, go directly to job role page
                      onNavigate && onNavigate('job-role', job.title);
                    } else if (user?.type === 'employer') {
                      // Employer trying to access candidate features
                      if (onShowNotification) {
                        onShowNotification({
                          type: 'info',
                          message: 'You are currently logged in as an employer. Please logout and login as a candidate to access candidate features.'
                        });
                      }
                    } else {
                      // User not logged in, show registration first
                      sessionStorage.setItem('pendingJobRole', job.title);
                      onNavigate && onNavigate('register');
                    }
                  }}
                  className="group relative border-2 border-gray-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden h-32 transform hover:scale-105 active:scale-95" 
                  style={{ backgroundImage: `url(${job.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-all"></div>
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white rounded-full -mr-10 -mt-10 opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative z-10">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm group-hover:shadow-md transition-all">
                        <job.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <span className="font-semibold text-white group-hover:text-blue-300 transition-colors text-sm">
                        {job.title}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">In-Demand Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                onClick={() => onNavigate && onNavigate('skill-detail', skill)}
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium hover:bg-blue-200 transition-colors cursor-pointer transform hover:scale-105 active:scale-95"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrowseJobs;