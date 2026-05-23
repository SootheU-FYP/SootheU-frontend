import axios from 'axios';
import { Auth } from './Auth';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const isPublicAuthRequest = (config) => {
  const url = config?.url || '';
  return url.includes('/user/login/') || url.includes('/user/register/');
};

API.interceptors.request.use(
  (config) => {
    const token = Auth.getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401 && !isPublicAuthRequest(error.config)) {
      Auth.removeToken();
      localStorage.removeItem('sootheu_user');

      if (!window.location.pathname.startsWith('/auth')) {
        window.location.href = '/auth';
      }
    }

    return Promise.reject(error);
  }
);

export default API;
