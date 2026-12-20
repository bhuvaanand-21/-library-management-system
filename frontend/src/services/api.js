import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_BASE}/api`
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('olms_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url || '';
    if (err.response?.status === 401 && !url.includes('/login')) {
      const rawUser = localStorage.getItem('olms_user');
      const wasAdmin = rawUser ? JSON.parse(rawUser)?.role === 'admin' : false;
      localStorage.removeItem('olms_token');
      localStorage.removeItem('olms_user');
      window.location.href = wasAdmin ? '/admin-login' : '/';
    }
    return Promise.reject(err);
  }
);

export function getBookImageUrl(filename) {
  if (!filename) return '/assets/img/logo.png';
  return `${API_BASE}/bookimg/${filename}`;
}

export default api;
