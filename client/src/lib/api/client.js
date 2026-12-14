import axios from "axios";

// Single axios instance for the whole client.
// Override the API origin with VITE_API_BASE_URL when needed.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
).replace(/\/$/, "");

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("nexcraft_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("nexcraft_admin_token");
      localStorage.removeItem("nexcraft_admin_user");
    }
    return Promise.reject(error);
  },
);

export default apiClient;
