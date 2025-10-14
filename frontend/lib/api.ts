import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post(`${API_URL}/api/auth/refresh`, {
          refreshToken,
        });

        const { accessToken } = response.data;
        localStorage.setItem('accessToken', accessToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        if (typeof window !== 'undefined') {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/auth/signin';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  signup: (data: any) => api.post('/api/auth/signup', data),
  signin: (data: any) => api.post('/api/auth/signin', data),
  me: () => api.get('/api/auth/me'),
  refresh: (refreshToken: string) => api.post('/api/auth/refresh', { refreshToken }),
  getManagers: () => api.get('/api/auth/managers'),
};

// User API
export const userAPI = {
  getAll: () => api.get('/api/users'),
  getById: (id: string) => api.get(`/api/users/${id}`),
  update: (id: string, data: any) => api.patch(`/api/users/${id}`, data),
  delete: (id: string) => api.delete(`/api/users/${id}`),
  getTeamMembers: () => api.get('/api/users/team/members'),
  getManagers: () => api.get('/api/users/managers/list'),
};

// Leave API
export const leaveAPI = {
  create: (data: any) => api.post('/api/leaves', data),
  getMyLeaves: () => api.get('/api/leaves/my-leaves'),
  getPendingApprovals: () => api.get('/api/leaves/pending-approvals'),
  updateStatus: (id: string, data: any) => api.patch(`/api/leaves/${id}/status`, data),
};

// Goal API
export const goalAPI = {
  create: (data: any) => api.post('/api/goals', data),
  getTeamGoals: () => api.get('/api/goals/team'),
  getMyGoals: () => api.get('/api/goals/employee/my-goals'),
  update: (id: string, data: any) => api.patch(`/api/goals/${id}`, data),
  updateStatus: (id: string, data: any) => api.patch(`/api/goals/${id}/status`, data),
  delete: (id: string) => api.delete(`/api/goals/${id}`),
};

// Attendance API
export const attendanceAPI = {
  checkIn: (data: any) => api.post('/api/attendance/check-in', data),
  checkOut: (data: any) => api.post('/api/attendance/check-out', data),
  getMyAttendance: () => api.get('/api/attendance/my-attendance'),
  getTeamAttendance: () => api.get('/api/attendance/team'),
  getTeamReport: () => api.get('/api/attendance/team/report'),
};

// Document API
export const documentAPI = {
  upload: (data: FormData) => api.post('/api/documents/upload', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getMyDocuments: () => api.get('/api/documents/my-documents'),
  getTeamDocuments: (userId: string) => api.get(`/api/documents/team/${userId}`),
  delete: (id: string) => api.delete(`/api/documents/${id}`),
  verify: (id: string, data: any) => api.patch(`/api/documents/${id}/verify`, data),
};

// Payroll API
export const payrollAPI = {
  getMyPayslips: () => api.get('/api/payroll/my-payslips'),
  getUserPayslips: (userId: string) => api.get(`/api/payroll/user/${userId}`),
  getAll: () => api.get('/api/payroll/all'),
};

// Learning API
export const learningAPI = {
  enroll: (data: any) => api.post('/api/learning/enroll', data),
  updateProgress: (id: string, data: any) => api.patch(`/api/learning/${id}/progress`, data),
  getMyCourses: () => api.get('/api/learning/my-courses'),
  getTeamLearning: (userId: string) => api.get(`/api/learning/team/${userId}`),
  getTeamSummary: () => api.get('/api/learning/team-summary'),
  getAll: () => api.get('/api/learning/all'),
};

// Notification API
export const notificationAPI = {
  getMyNotifications: () => api.get('/api/notifications'),
  markAsRead: (id: string) => api.patch(`/api/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/api/notifications/read-all'),
};

