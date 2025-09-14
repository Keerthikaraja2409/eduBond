import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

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
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  getUserById: (id) => api.get(`/users/${id}`),
  searchUsers: (params) => api.get('/users/search', { params }),
};

export const profileAPI = {
  updateAlumniProfile: (profileData) => api.put('/profiles/alumni', profileData),
  updateStudentProfile: (profileData) => api.put('/profiles/student', profileData),
};

export const connectionAPI = {
  sendRequest: (receiverId) => api.post(`/connections/send/${receiverId}`),
  acceptRequest: (connectionId) => api.put(`/connections/accept/${connectionId}`),
  rejectRequest: (connectionId) => api.put(`/connections/reject/${connectionId}`),
  getAcceptedConnections: () => api.get('/connections/accepted'),
  getPendingRequests: () => api.get('/connections/pending'),
  getSentRequests: () => api.get('/connections/sent'),
};

export const messageAPI = {
  sendMessage: (receiverId, content) => api.post(`/messages/send/${receiverId}`, { content }),
  getConversation: (userId) => api.get(`/messages/conversation/${userId}`),
};

export const adminAPI = {
  getAllUsers: (params) => api.get('/admin/users', { params }),
  verifyUser: (userId) => api.put(`/admin/users/${userId}/verify`),
};

export default api;