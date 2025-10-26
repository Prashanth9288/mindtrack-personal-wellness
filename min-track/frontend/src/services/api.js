import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  setToken: (token) => {
    if (token) {
      api.defaults.headers.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.Authorization;
    }
  },

  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
  getCurrentUser: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (currentPassword, newPassword) => 
    api.post('/auth/change-password', { currentPassword, newPassword }),
};

// Habits API
export const habitsAPI = {
  getHabits: (params) => api.get('/habits', { params }),
  getHabit: (id) => api.get(`/habits/${id}`),
  createHabit: (data) => api.post('/habits', data),
  updateHabit: (id, data) => api.put(`/habits/${id}`, data),
  deleteHabit: (id) => api.delete(`/habits/${id}`),
  completeHabit: (id, data) => api.post(`/habits/${id}/complete`, data),
  removeCompletion: (id) => api.delete(`/habits/${id}/complete`),
  getHabitAnalytics: (id, params) => api.get(`/habits/${id}/analytics`, { params }),
  getTodayHabits: () => api.get('/habits/dashboard/today'),
};

// Moods API
export const moodsAPI = {
  getMoods: (params) => api.get('/moods', { params }),
  getMood: (id) => api.get(`/moods/${id}`),
  createMood: (data) => api.post('/moods', data),
  updateMood: (id, data) => api.put(`/moods/${id}`, data),
  deleteMood: (id) => api.delete(`/moods/${id}`),
  getMoodTrends: (params) => api.get('/moods/analytics/trends', { params }),
  getMoodCorrelation: (params) => api.get('/moods/analytics/correlation', { params }),
};

// Goals API
export const goalsAPI = {
  getGoals: (params) => api.get('/goals', { params }),
  getGoal: (id) => api.get(`/goals/${id}`),
  createGoal: (data) => api.post('/goals', data),
  updateGoal: (id, data) => api.put(`/goals/${id}`, data),
  deleteGoal: (id) => api.delete(`/goals/${id}`),
  updateProgress: (id, data) => api.post(`/goals/${id}/progress`, data),
  getGoalAnalytics: (id, params) => api.get(`/goals/${id}/analytics`, { params }),
  getGoalsOverview: () => api.get('/goals/dashboard/overview'),
};

// Analytics API
export const analyticsAPI = {
  getDashboard: (params) => api.get('/analytics/dashboard', { params }),
  getTrends: (params) => api.get('/analytics/trends', { params }),
  getInsights: (params) => api.get('/analytics/insights', { params }),
};

// Social API
export const socialAPI = {
  getLeaderboard: (params) => api.get('/social/leaderboard', { params }),
  getSocialStats: () => api.get('/social/stats'),
  shareProgress: (data) => api.post('/social/share', data),
};

// AI API
export const aiAPI = {
  getSuggestions: (params) => api.get('/ai/suggestions', { params }),
  analyze: (data, params) => api.post('/ai/analyze', data, { params }),
  getMotivation: () => api.get('/ai/motivation'),
};

export default api;
