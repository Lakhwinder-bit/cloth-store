import axios from 'axios';

export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token when user is authenticated
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('arkiv_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize errors cleanly for UI components
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Something went wrong. Please try again.';
    return Promise.reject({
      status: error?.response?.status || 0,
      message,
      raw: error,
    });
  }
);

export const delay = (ms = 260) => new Promise((resolve) => setTimeout(resolve, ms));

export default api;
