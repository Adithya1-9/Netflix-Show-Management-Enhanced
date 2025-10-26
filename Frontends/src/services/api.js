import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
};

export const showsAPI = {
  getAll: () => api.get('/shows/allShows'),
  create: (showData) => api.post('/shows/addShow', showData),
  update: (id, showData) => api.put(`/shows/${id}`, showData),
  delete: (id) => api.delete(`/shows/${id}`),
};

export const contentAPI = {
  getAll: () => api.get('/content/all'),
  create: (contentData) => api.post('/content/add', contentData),
  update: (id, contentData) => api.put(`/content/${id}`, contentData),
};

export const productionAPI = {
  getAll: () => api.get('/production/all'),
  create: (productionData) => api.post('/production/add', productionData),
  update: (id, productionData) => api.put(`/production/${id}`, productionData),
};

export default api;