import React from 'react';
import { BookOpen, FileText, MessageSquare, TrendingUp, Users, Heart, Radio, ArrowRight } from 'lucide-react';

interface CareerResourcesProps {
  onNavigate?: (page: string, topic?: string) => void;
}

const CareerResources: React.FC<CareerResourcesProps> = ({ onNavigate }) => {
  const categories = [
    { icon: BookOpen, name: "Job Hunting", color: "blue", bgImage: "./images/jobhunting.jpg" },
    { icon: FileText, name: "Resume Help", color: "green", bgImage: "./images/resume.jpg" },
    { icon: MessageSquare, name: "Interview Tips", color: "purple", bgImage: "./images/analyst.jpg" },
    { icon: TrendingUp, name: "Career Path", color: "orange", bgImage: "./images/market.jpg" },
    { icon: Users, name: "Career Growth", color: "indigo", bgImage: "./images/salary.jpg" },
    { icon: Heart, name: "Diversity & Inclusion", color: "pink", bgImage: "./images/diversityandinclusion.jpg" },
    { icon: FileText, name: "Trinitejob Daily", color: "cyan", bgImage: "./images/trinityjobsdaily.jpg" },
    { icon: Radio, name: "Tech Connects Podcast", color: "red", bgImage: "./images/techconnectspodcast.jpg" },
  ];

  return (
    <section id="career-resources" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Career Advice, Insights & Resources
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Unlock expert guidance—from resume tips to interview insights and career growth strategies.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {categories.map((category, index) => (
            <div
              key={index}
              onClick={() => {
                if (onNavigate) {
                  if (category.name === 'Job Hunting') {
                    onNavigate('job-hunting');
                  } else if (category.name === 'Resume Help') {
                    onNavigate('resume-help');
                  } else if (category.name === 'Interview Tips') {
                    onNavigate('interview-tips');
                  } else {
                    onNavigate('career-advice', category.name);
                  }
                }
              }}
              className="group relative bg-white border-2 border-gray-100 rounded-xl p-6 text-center hover:border-blue-200 hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden"
              style={{
                backgroundImage: `url(${category.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-${category.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <category.icon className={`w-6 h-6 text-${category.color}-600`} />
              </div>
              <h3 className="font-semibold text-black bg-white px-3 py-1 rounded-lg inline-block group-hover:text-blue-600 transition-colors">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button 
            onClick={() => onNavigate && onNavigate('career-insights-hub')}
            className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 mx-auto"
          >
            <span>Get more career insights</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CareerResources;