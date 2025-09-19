import React, { useRef, useState } from 'react';
import { Zap, Users, Target, ArrowRight, Building } from 'lucide-react';

interface EmployerSolutionsProps {
  onNavigate?: (page: string) => void;
}

const EmployerSolutions: React.FC<EmployerSolutionsProps> = ({ onNavigate }) => {
  const features = [
    {
      icon: Zap,
      title: "AI-Powered Matching",
      description: "Our advanced algorithms connect you with the perfect candidates"
    },
    {
      icon: Users,
      title: "7M+ Tech Professionals",
      description: "Access the largest pool of qualified tech talent"
    },
    {
      icon: Target,
      title: "Precise Targeting",
      description: "Find candidates with exact skills and experience you need"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <InteractiveDashboard />
          
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Find and Hire Top Tech Talent
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              With access to millions of tech professionals and AI-powered matching tools, Trinitejob makes hiring fast, effective, and efficient.
            </p>
            
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate && onNavigate('candidate-search')}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <span>Hire tech talent</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button 
                onClick={() => onNavigate && onNavigate('job-posting')}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Post a job</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InteractiveDashboard = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  };

  return (
    <div 
      className="relative order-2 lg:order-1 p-8" 
      style={{ perspective: '1000px' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div 
        ref={cardRef}
        className={`bg-gray-900 rounded-2xl shadow-2xl p-8 relative overflow-hidden border border-gray-700 transition-all duration-200 ease-out cursor-pointer ${
          isHovered ? 'shadow-3xl' : ''
        }`}
        style={{
          transform,
          transformStyle: 'preserve-3d',
          backgroundImage: `linear-gradient(135deg, rgba(17,24,39,0.95), rgba(17,24,39,0.9)), url('./images/market.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div 
          className="flex items-center space-x-3 mb-6 relative z-10 transition-colors duration-200"
          style={{ transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)' }}
        >
          <Building className="w-8 h-8 text-blue-400" style={{ transform: isHovered ? 'translateZ(10px)' : 'translateZ(0px)' }} />
          <div>
            <h3 className={`font-bold transition-all duration-500 ${
              isHovered ? 'text-blue-300' : 'text-white'
            }`}>Hiring Dashboard</h3>
            <p className="text-gray-300 text-sm">Manage your recruitment process</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div 
            className={`flex items-center justify-between p-4 border rounded-lg backdrop-blur-sm transition-colors duration-200 ${
              isHovered ? 'border-green-400' : 'border-gray-600'
            }`}
            style={{ backgroundColor: isHovered ? 'rgba(55, 65, 81, 0.7)' : 'rgba(31, 41, 55, 0.5)' }}
            style={{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center" style={{ transform: isHovered ? 'translateZ(10px)' : 'translateZ(0px)' }}>
                <span className="text-white font-semibold">JS</span>
              </div>
              <div>
                <p className="font-medium text-white">John Smith</p>
                <p className="text-sm text-gray-300">Senior React Developer</p>
              </div>
            </div>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm" style={{ transform: isHovered ? 'translateZ(15px)' : 'translateZ(0px)' }}>
              95% match
            </span>
          </div>
          
          <div 
            className={`flex items-center justify-between p-4 border rounded-lg backdrop-blur-sm transition-colors duration-200 ${
              isHovered ? 'border-blue-400' : 'border-gray-600'
            }`}
            style={{ backgroundColor: isHovered ? 'rgba(55, 65, 81, 0.7)' : 'rgba(31, 41, 55, 0.5)' }}
            style={{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center" style={{ transform: isHovered ? 'translateZ(10px)' : 'translateZ(0px)' }}>
                <span className="text-white font-semibold">SA</span>
              </div>
              <div>
                <p className="font-medium text-white">Sarah Anderson</p>
                <p className="text-sm text-gray-300">AI Engineer</p>
              </div>
            </div>
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm" style={{ transform: isHovered ? 'translateZ(15px)' : 'translateZ(0px)' }}>
              92% match
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerSolutions;