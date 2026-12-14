import axios from "axios";
import { shouldClearAdminSession } from "./sessionPolicy";

// Single axios instance for the admin console.
// Override the API origin with VITE_API_BASE_URL when needed.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
).replace(/\/$/, "");

export const TOKEN_KEY = "nexcraft_admin_token";
export const USER_KEY = "nexcraft_admin_user";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (shouldClearAdminSession(error.response?.status)) {
      const hadSession = Boolean(localStorage.getItem(TOKEN_KEY));
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);

      if (hadSession && !error.config?.url?.endsWith("/admin/auth/login")) {
        window.dispatchEvent(new Event("nexcraft:unauthorized"));
      }
    }
    return Promise.reject(error);
  },
);

export default apiClient;
