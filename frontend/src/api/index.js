import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 60000,
});

// Attach auth token or session ID from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ldna_token');
  const sessionId = localStorage.getItem('ldna_session_id');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (sessionId) {
    config.headers['X-Session-ID'] = sessionId;
  }
  return config;
});

// Auth
export const register = (data) => api.post('/api/auth/register', data);
export const login = (idToken) => api.post('/api/auth/login', { idToken });

// Session
export const createSession = () => api.post('/api/session/create');

// Profile
export const analyzeProfile = (answers) => api.post('/api/profile/analyze', { answers });
export const getProfile = () => api.get('/api/profile');

// Blueprint
export const generateBlueprint = (topic, profileId) =>
  api.post('/api/blueprint/generate', { topic, profileId });
export const getBlueprints = () => api.get('/api/blueprint');
export const getBlueprintById = (id) => api.get(`/api/blueprint/${id}`);
export const deleteBlueprint = (id) => api.delete(`/api/blueprint/${id}`);
export const updateProgress = (blueprintId, data) =>
  api.put(`/api/blueprint/${blueprintId}/progress`, data);

export default api;
