import React, { useState, useEffect } from 'react';
import { User, Briefcase, FileText, Bookmark } from 'lucide-react';
import ProfileCompletion from '../components/ProfileCompletion';

interface CandidateDashboardPageProps {
  onNavigate: (page: string) => void;
}

const CandidateDashboardPage: React.FC<CandidateDashboardPageProps> = ({ onNavigate }) => {
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [stats, setStats] = useState({
    applications: 0,
    interviews: 0,
    profileViews: 0,
    savedJobs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      fetchUserApplications(parsedUser.id);
    }
  }, []);

  const fetchUserApplications = async (userId: string) => {
    try {
      // Fetch applications
      const appResponse = await fetch(`http://localhost:5000/api/users/${userId}/applications`);
      const userApplications = appResponse.ok ? await appResponse.json() : [];
      setApplications(userApplications);
      
      // Fetch saved jobs
      const savedResponse = await fetch(`http://localhost:5000/api/users/${userId}/saved-jobs`);
      const savedJobs = savedResponse.ok ? await savedResponse.json() : [];
      
      // Calculate stats from real data
      setStats({
        applications: userApplications.length,
        interviews: userApplications.filter((app: any) => app.status === 'shortlisted').length,
        profileViews: Math.floor(Math.random() * 50) + 20, // Mock data for now
        savedJobs: savedJobs.length
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Candidate Dashboard</h1>
          <p className="text-gray-600 mt-2">Track your applications and find new opportunities</p>
        </div>

        <ProfileCompletion 
          user={user} 
          onNavigateToProfile={() => onNavigate('candidate-profile')} 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Applications</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.applications}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Interviews</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.interviews}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <User className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Profile Views</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.profileViews}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Bookmark className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Saved Jobs</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.savedJobs}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Applications</h3>
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-8">
                  <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No applications yet</p>
                  <p className="text-sm text-gray-400">Start applying to jobs to see them here</p>
                </div>
              ) : (
                applications.slice(0, 3).map((application: any) => {
                  const statusColors = {
                    pending: 'bg-yellow-100 text-yellow-800',
                    reviewed: 'bg-blue-100 text-blue-800',
                    shortlisted: 'bg-green-100 text-green-800',
                    rejected: 'bg-red-100 text-red-800',
                    hired: 'bg-purple-100 text-purple-800'
                  };
                  
                  return (
                    <div key={application._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{application.job_details?.title || 'Job Title'}</p>
                        <p className="text-sm text-gray-600">
                          {application.job_details?.company || 'Company'} • Applied {new Date(application.applied_at).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm capitalize ${statusColors[application.status as keyof typeof statusColors] || statusColors.pending}`}>
                        {application.status}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => onNavigate('job-listings')}
                className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <p className="font-medium text-blue-900">Browse Jobs</p>
                <p className="text-sm text-blue-600">Find new opportunities</p>
              </button>
              <button 
                onClick={() => onNavigate('candidate-profile')}
                className="w-full text-left p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              >
                <p className="font-medium text-green-900">Update Profile</p>
                <p className="text-sm text-green-600">Keep your information current</p>
              </button>
              <button 
                onClick={() => onNavigate('resume-help')}
                className="w-full text-left p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
              >
                <p className="font-medium text-purple-900">Resume Builder</p>
                <p className="text-sm text-purple-600">Create or update your resume</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboardPage;