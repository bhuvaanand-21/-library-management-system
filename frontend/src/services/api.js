import axios from 'axios';

const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const RAW_API_URL = isLocalhost ? '' : (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const API_BASE_URL = RAW_API_URL
  ? RAW_API_URL.endsWith('/api')
    ? RAW_API_URL
    : `${RAW_API_URL}/api`
  : '/api';
const SERVER_ORIGIN = RAW_API_URL.replace(/\/api$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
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
  async (err) => {
    const config = err.config;
    const status = err.response?.status;
    const isColdStartRetryable =
      config &&
      !config._retriedColdStart &&
      (!err.response || err.code === 'ECONNABORTED' || status === 502 || status === 503 || status === 504);

    if (isColdStartRetryable) {
      config._retriedColdStart = true;
      await new Promise((resolve) => setTimeout(resolve, 2500));
      return api(config);
    }

    const url = config?.url || '';
    if (status === 401 && !url.includes('/login')) {
      const rawUser = localStorage.getItem('olms_user');
      const wasAdmin = rawUser ? JSON.parse(rawUser)?.role === 'admin' : false;
      localStorage.removeItem('olms_token');
      localStorage.removeItem('olms_user');
      window.location.href = wasAdmin ? '/admin-login' : '/';
    }
    return Promise.reject(err);
  }
);

let wakePromise = null;
/**
 * Ping /api/health to wake a sleeping Render backend as soon as the app opens.
 */
export function wakeBackend() {
  if (!wakePromise) {
    wakePromise = api.get('/health').catch((err) => {
      wakePromise = null;
      throw err;
    });
  }
  return wakePromise;
}

export function getBookImageUrl(filename) {
  if (!filename) return '/assets/img/logo.png';
  return `${SERVER_ORIGIN}/bookimg/${filename}`;
}

export default api;
