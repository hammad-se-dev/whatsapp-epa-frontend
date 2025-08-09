import config from '../config/environment.js';

const API_BASE_URL = config.API_URL;

// Generic API request function
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
}

// Job API endpoints
export const jobsApi = {
  // Get all jobs (for admin)
  getJobs: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/jobs${queryString ? `?${queryString}` : ''}`);
  },

  // Get live jobs (for job seekers)
  getLiveJobs: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/jobs/live${queryString ? `?${queryString}` : ''}`);
  },

  // Get single job
  getJob: async (id) => {
    return apiRequest(`/jobs/${id}`);
  },

  // Approve job
  approveJob: async (id, adminNotes = '') => {
    return apiRequest(`/jobs/approve/${id}`, {
      method: 'POST',
      body: JSON.stringify({ adminNotes }),
    });
  },

  // Reject job
  rejectJob: async (id, adminNotes = '', reason = '') => {
    return apiRequest(`/jobs/reject/${id}`, {
      method: 'POST',
      body: JSON.stringify({ adminNotes, reason }),
    });
  },

  // Get job applications
  getJobApplications: async (id) => {
    return apiRequest(`/jobs/${id}/applications`);
  },

  // Update application status
  updateApplicationStatus: async (applicationId, status) => {
    return apiRequest(`/jobs/applications/${applicationId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  // Get jobs by employer
  getEmployerJobs: async (employerId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/jobs/employer/${employerId}${queryString ? `?${queryString}` : ''}`);
  },

  // Get job analytics
  getJobAnalytics: async () => {
    return apiRequest('/jobs/analytics/summary');
  },
};

// User API endpoints
export const usersApi = {
  // Get all users
  getUsers: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/users${queryString ? `?${queryString}` : ''}`);
  },

  // Get user details
  getUser: async (id) => {
    return apiRequest(`/users/${id}`);
  },

  // Get user analytics
  getUserAnalytics: async () => {
    return apiRequest('/users/analytics');
  },
};

// Stripe/Payment API endpoints
export const paymentsApi = {
  // Get Stripe public key
  getPublicKey: async () => {
    return apiRequest('/stripe/public-key');
  },

  // Create payment intent for job application
  createPaymentIntent: async (jobId, userId, amount = 500) => {
    return apiRequest('/stripe/create-payment-intent', {
      method: 'POST',
      body: JSON.stringify({ jobId, userId, amount }),
    });
  },

  // Create payment intent for job posting
  createJobPaymentIntent: async (userId, amount = 2000) => {
    return apiRequest('/stripe/create-job-payment-intent', {
      method: 'POST',
      body: JSON.stringify({ userId, amount }),
    });
  },

  // Notify job approved
  notifyJobApproved: async (jobId) => {
    return apiRequest('/stripe/notify-job-approved', {
      method: 'POST',
      body: JSON.stringify({ jobId }),
    });
  },

  // Notify job rejected
  notifyJobRejected: async (jobId, reason) => {
    return apiRequest('/stripe/notify-job-rejected', {
      method: 'POST',
      body: JSON.stringify({ jobId, reason }),
    });
  },
};

// WhatsApp API endpoints
export const whatsappApi = {
  // Send message (if needed from admin)
  sendMessage: async (to, message) => {
    return apiRequest('/whatsapp/send', {
      method: 'POST',
      body: JSON.stringify({ to, message }),
    });
  },
};

// Combined analytics endpoint
export const analyticsApi = {
  // Get dashboard stats
  getDashboardStats: async () => {
    try {
      const [userAnalytics, jobAnalytics] = await Promise.all([
        usersApi.getUserAnalytics(),
        jobsApi.getJobAnalytics()
      ]);

      return {
        users: userAnalytics.users,
        jobs: jobAnalytics.jobs,
        applications: jobAnalytics.applications,
        revenue: userAnalytics.revenue,
        recent: jobAnalytics.recent,
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },

  // Get recent activity (you might need to create this endpoint in backend)
  getRecentActivity: async () => {
    // This could be a combination of recent jobs, applications, etc.
    // For now, we'll return mock data or combine existing endpoints
    try {
      const [jobs, users] = await Promise.all([
        jobsApi.getJobs({ limit: 10 }),
        usersApi.getUsers({ limit: 10 })
      ]);

      // Transform into activity format
      const activities = [];
      
      jobs.jobs?.forEach(job => {
        activities.push({
          id: `job-${job._id}`,
          type: job.status === 'pending_approval' ? 'job_posting' : 'approval',
          user: job.employerId?.whatsappNumber || 'Unknown',
          job: job.title,
          time: new Date(job.createdAt).toLocaleString(),
          amount: job.status === 'pending_approval' ? '$20' : '-',
        });
      });

      return activities.slice(0, 5); // Return latest 5 activities
    } catch (error) {
      console.error('Error fetching recent activity:', error);
      return [];
    }
  },
};

export default {
  jobs: jobsApi,
  users: usersApi,
  payments: paymentsApi,
  whatsapp: whatsappApi,
  analytics: analyticsApi,
};
