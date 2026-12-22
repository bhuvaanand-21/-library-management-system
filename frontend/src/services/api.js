import axios from 'axios';

const RAW_API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const API_BASE_URL = RAW_API_URL
  ? RAW_API_URL.endsWith('/api')
    ? RAW_API_URL
    : `${RAW_API_URL}/api`
  : '/api';
const SERVER_ORIGIN = RAW_API_URL.replace(/\/api$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('olms_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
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
  return `${SERVER_ORIGIN}/bookimg/${filename}`;
}

export default api;
