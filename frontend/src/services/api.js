import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally — clear stale token
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(err);
  }
);

// ── Assignment endpoints ──────────────────────────────────
export const assignmentService = {
  getAll: () => api.get('/assignments').then((r) => r.data.assignments),
  getById: (id) => api.get(`/assignments/${id}`).then((r) => r.data),
  getSolution: (id) => api.get(`/assignments/${id}/solution`).then((r) => r.data),
};

// ── Query execution ───────────────────────────────────────
export const queryService = {
  execute: (assignmentId, query) =>
    api.post('/queries/execute', { assignmentId, query }).then((r) => r.data),
};

// ── Hints ─────────────────────────────────────────────────
export const hintService = {
  getHint: (assignmentId, currentQuery) =>
    api.post('/hints', { assignmentId, currentQuery }).then((r) => r.data.hint),
};

// ── Auth ──────────────────────────────────────────────────
export const authService = {
  register: (data) => api.post('/auth/register', data).then((r) => r.data),
  login: (data) => api.post('/auth/login', data).then((r) => r.data),
  getMe: () => api.get('/auth/me').then((r) => r.data.user),
};

// ── Attempts ──────────────────────────────────────────────
export const attemptService = {
  getAttempts: (assignmentId) =>
    api.get('/attempts', { params: { assignmentId } }).then((r) => r.data.attempts),
};

export default api;
