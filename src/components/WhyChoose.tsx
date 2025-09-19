import React from 'react';
import { Filter, Brain, Eye, ArrowRight, Sparkles } from 'lucide-react';

interface WhyChooseProps {
  onNavigate?: (page: string) => void;
}

const WhyChoose: React.FC<WhyChooseProps> = ({ onNavigate }) => {
  const highlights = [
    {
      icon: Filter,
      title: "Tech jobs only",
      description: "Filter out the noise—focus on relevant roles crafted for tech professionals.",
      gradient: "from-blue-500 to-cyan-500",
      bgImage: "./images/market.jpg"
    },
    {
      icon: Brain,
      title: "Smart job matching",
      description: "Trinitejob Match connects your skills and experience with the right jobs—make your applications faster and smarter.",
      gradient: "from-green-500 to-emerald-500",
      bgImage: "./images/AIpicture.jpg"
    },
    {
      icon: Eye,
      title: "Company insights & connection",
      description: "Explore recruiter and company profiles to fit your ideal workplace.",
      gradient: "from-purple-500 to-pink-500",
      bgImage: "./images/salary.jpg"
    }
  ];

  return (
    <>
      <style jsx>{`
        @keyframes shake-0 {
          0%, 100% { transform: translateX(0); }
          10% { transform: translateX(-1px) rotate(-0.5deg); }
          20% { transform: translateX(1px) rotate(0.5deg); }
          30% { transform: translateX(-1px) rotate(-0.5deg); }
          40% { transform: translateX(1px) rotate(0.5deg); }
          50% { transform: translateX(0) rotate(0deg); }
        }
        @keyframes shake-1 {
          0%, 100% { transform: translateY(0); }
          15% { transform: translateY(-1px) rotate(0.5deg); }
          25% { transform: translateY(1px) rotate(-0.5deg); }
          35% { transform: translateY(-1px) rotate(0.5deg); }
          45% { transform: translateY(1px) rotate(-0.5deg); }
          55% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes shake-2 {
          0%, 100% { transform: translateX(0) translateY(0); }
          12% { transform: translateX(-0.5px) translateY(-0.5px) rotate(-0.3deg); }
          24% { transform: translateX(0.5px) translateY(0.5px) rotate(0.3deg); }
          36% { transform: translateX(-0.5px) translateY(0.5px) rotate(-0.3deg); }
          48% { transform: translateX(0.5px) translateY(-0.5px) rotate(0.3deg); }
          60% { transform: translateX(0) translateY(0) rotate(0deg); }
        }
      `}</style>
      <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-green-500 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Join Trinitejob?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tailored for Tech Pros—Not General Job Seekers
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {highlights.map((highlight, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-pulse hover:animate-none"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.9)), url(${highlight.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                animation: `shake-${index} 3s ease-in-out infinite`
              }}
            >
              {/* Gradient Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${highlight.gradient} p-0.5 group-hover:p-1 transition-all duration-300`}>
                <div className="h-full w-full rounded-2xl bg-white"></div>
              </div>
              {/* Content */}
              <div className="relative z-20 p-8 text-center">
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${highlight.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <highlight.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
              
              {/* Subtle Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button 
            onClick={() => onNavigate && onNavigate('job-listings')}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 mx-auto"
          >
            <span>Get started for free</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      </section>
    </>
  );
};

export default WhyChoose;