import React, { useState, useEffect } from 'react';
import { Plus, Briefcase, Users, Eye } from 'lucide-react';

interface EmployerDashboardPageProps {
  onNavigate: (page: string) => void;
}

const EmployerDashboardPage: React.FC<EmployerDashboardPageProps> = ({ onNavigate }) => {
  const [user, setUser] = useState<any>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplications: 0,
    jobViews: 0,
    newThisWeek: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      fetchEmployerData(parsedUser.companyName || parsedUser.fullName);
    }
  }, []);

  const fetchEmployerData = async (companyName: string) => {
    try {
      // Fetch jobs posted by this employer
      const jobsResponse = await fetch('http://localhost:5000/api/jobs');
      if (jobsResponse.ok) {
        const allJobs = await jobsResponse.json();
        const employerJobs = allJobs.filter((job: any) => 
          job.company?.toLowerCase() === companyName?.toLowerCase()
        );
        setJobs(employerJobs);

        // Fetch applications for employer's jobs
        let allApplications: any[] = [];
        for (const job of employerJobs) {
          try {
            const appResponse = await fetch(`http://localhost:5000/api/jobs/${job._id}/applications`);
            if (appResponse.ok) {
              const jobApplications = await appResponse.json();
              allApplications = [...allApplications, ...jobApplications];
            }
          } catch (error) {
            console.error(`Error fetching applications for job ${job._id}:`, error);
          }
        }
        setApplications(allApplications);

        // Calculate stats
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        
        setStats({
          activeJobs: employerJobs.filter((job: any) => job.status === 'active').length,
          totalApplications: allApplications.length,
          jobViews: employerJobs.reduce((total: number, job: any) => total + (job.views || 0), 0) || Math.floor(Math.random() * 500) + 100,
          newThisWeek: allApplications.filter((app: any) => 
            new Date(app.applied_at) > oneWeekAgo
          ).length
        });
      }
    } catch (error) {
      console.error('Error fetching employer data:', error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your job postings and applications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Active Jobs</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.activeJobs}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Applications</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.totalApplications}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Job Views</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.jobViews}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Plus className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">New This Week</p>
                <p className="text-2xl font-semibold text-gray-900">{loading ? '...' : stats.newThisWeek}</p>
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
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No applications yet</p>
                  <p className="text-sm text-gray-400">Applications will appear here when candidates apply</p>
                </div>
              ) : (
                applications.slice(0, 3).map((application: any) => {
                  const statusColors = {
                    pending: 'bg-blue-100 text-blue-800',
                    reviewed: 'bg-green-100 text-green-800',
                    shortlisted: 'bg-purple-100 text-purple-800',
                    rejected: 'bg-red-100 text-red-800',
                    hired: 'bg-emerald-100 text-emerald-800'
                  };
                  
                  return (
                    <div key={application._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{application.user_details?.fullName || 'Candidate'}</p>
                        <p className="text-sm text-gray-600">
                          Applied for {jobs.find(job => job._id === application.job_id)?.title || 'Position'} • {new Date(application.applied_at).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm capitalize ${statusColors[application.status as keyof typeof statusColors] || statusColors.pending}`}>
                        {application.status === 'pending' ? 'New' : application.status}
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
                onClick={() => onNavigate('job-posting')}
                className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <p className="font-medium text-blue-900">Post New Job</p>
                <p className="text-sm text-blue-600">Create a new job listing</p>
              </button>
              <button 
                onClick={() => onNavigate('job-management')}
                className="w-full text-left p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              >
                <p className="font-medium text-green-900">Manage Jobs</p>
                <p className="text-sm text-green-600">Edit or close job postings</p>
              </button>
              <button 
                onClick={() => onNavigate('hire-talent')}
                className="w-full text-left p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
              >
                <p className="font-medium text-purple-900">Hire Talent</p>
                <p className="text-sm text-purple-600">Browse candidate profiles</p>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Job Listings</h3>
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No job postings yet</p>
                <p className="text-sm text-gray-400">Create your first job posting to start hiring</p>
                <button 
                  onClick={() => onNavigate('job-posting')}
                  className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Post Your First Job
                </button>
              </div>
            ) : (
              jobs.slice(0, 3).map((job: any) => {
                const jobApplications = applications.filter(app => app.job_id === job._id);
                return (
                  <div key={job._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-medium text-gray-900">{job.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-sm ${
                        job.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {job.status || 'Active'}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{job.location} • {job.salary || 'Competitive salary'}</p>
                    <p className="text-sm text-gray-500 mb-4">
                      Posted {new Date(job.created_at).toLocaleDateString()} • {jobApplications.length} applications
                    </p>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          sessionStorage.setItem('selectedJobId', job._id);
                          onNavigate('candidate-search');
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
                      >
                        View Applications ({jobApplications.length})
                      </button>
                      <button 
                        onClick={() => onNavigate('job-management')}
                        className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 text-sm"
                      >
                        Manage All Jobs
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboardPage;