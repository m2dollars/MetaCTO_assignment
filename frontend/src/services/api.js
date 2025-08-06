import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const featuresAPI = {
  // Get all features
  getFeatures: () => api.get('/features'),
  
  // Get specific feature
  getFeature: (id) => api.get(`/features/${id}`),
  
  // Create new feature
  createFeature: (data) => api.post('/features', data),
  
  // Vote on feature
  voteFeature: (id, data) => api.put(`/features/${id}/vote`, data),
};

export const usersAPI = {
  // Get all users
  getUsers: () => api.get('/users'),
  
  // Create new user
  createUser: (data) => api.post('/users', data),
};

export default api; 