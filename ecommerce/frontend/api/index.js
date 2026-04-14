// ecommerce/frontend/api/index.js
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:5000",
  withCredentials: true,   // if you use cookies/JWT httpOnly
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Always read fresh from cookie
  const sessionMatch = document.cookie.match(/sessionId=([^;]+)/);
  const sessionId = sessionMatch ? sessionMatch[1] : null;
  if (sessionId) {
    config.headers['x-session-id'] = sessionId;
  }

  return config;
});

export default API;