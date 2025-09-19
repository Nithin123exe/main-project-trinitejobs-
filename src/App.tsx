import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import TechProfessionals from './components/TechProfessionals';
import CareerResources from './components/CareerResources';
import SalaryReport from './components/SalaryReport';
import EmployerSolutions from './components/EmployerSolutions';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import BrowseJobs from './components/BrowseJobs';
import TrinitejobDaily from './components/TrinitejobDaily';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';
import EmployerLoginModal from './components/EmployerLoginModal';
import EmployersPage from './pages/EmployersPage';
import JobListingsPage from './pages/JobListingsPage';
import CompaniesPage from './pages/CompaniesPage';
import JobHuntingPage from './pages/JobHuntingPage';
import ResumeHelpPage from './pages/ResumeHelpPage';
import InterviewTipsPage from './pages/InterviewTipsPage';
import CareerAdvicePage from './pages/CareerAdvicePage';
import CareerInsightsHubPage from './pages/CareerInsightsHubPage';
import SalaryReportPage from './pages/SalaryReportPage';
import CandidateSearchPage from './pages/CandidateSearchPage';
import JobPostingPage from './pages/JobPostingPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentTopic, setCurrentTopic] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showEmployerLoginModal, setShowEmployerLoginModal] = useState(false);

  const handleNavigation = (page: string, topic?: string) => {
    // Handle modal pages
    if (page === 'login') {
      setShowLoginModal(true);
      return;
    }
    if (page === 'register') {
      setShowRegisterModal(true);
      return;
    }
    if (page === 'employer-login') {
      setShowEmployerLoginModal(true);
      return;
    }
    
    setCurrentPage(page);
    if (topic) {
      setCurrentTopic(topic);
    }
    
    // Scroll to top when navigating to home
    if (page === 'home') {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  const closeModals = () => {
    setShowLoginModal(false);
    setShowRegisterModal(false);
    setShowEmployerLoginModal(false);
  };



  if (currentPage === 'employers') {
    return <EmployersPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'job-listings') {
    return <JobListingsPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'companies') {
    return <CompaniesPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'job-hunting') {
    return <JobHuntingPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'resume-help') {
    return <ResumeHelpPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'interview-tips') {
    return <InterviewTipsPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'career-advice') {
    return <CareerAdvicePage onNavigate={handleNavigation} topic={currentTopic} />;
  }

  if (currentPage === 'career-insights-hub') {
    return <CareerInsightsHubPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'salary-report') {
    return <SalaryReportPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'candidate-search') {
    return <CandidateSearchPage onNavigate={handleNavigation} />;
  }

  if (currentPage === 'job-posting') {
    return <JobPostingPage onNavigate={handleNavigation} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={handleNavigation} />
      <Hero onNavigate={handleNavigation} />
      <Stats />
      <TechProfessionals onNavigate={handleNavigation} />
      <CareerResources onNavigate={handleNavigation} />
      <SalaryReport onNavigate={handleNavigation} />
      <EmployerSolutions onNavigate={handleNavigation} />
      <WhyChoose onNavigate={handleNavigation} />
      <Testimonials />
      <BrowseJobs />
      <TrinitejobDaily />
      <Footer onNavigate={handleNavigation} />
      
      {/* Modals */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={closeModals} 
        onNavigate={handleNavigation} 
      />
      <RegisterModal 
        isOpen={showRegisterModal} 
        onClose={closeModals} 
        onNavigate={handleNavigation} 
      />
      <EmployerLoginModal 
        isOpen={showEmployerLoginModal} 
        onClose={closeModals} 
        onNavigate={handleNavigation} 
      />
    </div>
  );
}

export default App;