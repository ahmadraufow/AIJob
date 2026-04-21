import axios from "axios";

import { Auth } from "./Auth";

export const API_BASE_URL = "/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Request Interceptor to add Authorization headers
apiClient.interceptors.request.use(
  (config) => {
    const token = Auth.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor for handling token refreshes on 401 Unauthorized
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Avoid infinite loops by tagging requests that have already been retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = Auth.getRefreshToken();
        if (!refreshToken) {
          throw new Error("No refresh token available");
        }

        // Must use an independent axios instance or generic fetch to prevent infinite loops if refresh also fails
        const { data } = await axios.post(`${API_BASE_URL}/Auth/refresh-token`, { refreshToken });

        if (data?.data?.token) {
          Auth.saveTokens(data.data.token, data.data.refreshToken || refreshToken);
          
          // Update the original request's auth header
          if (originalRequest.headers) {
             originalRequest.headers.Authorization = `Bearer ${data.data.token}`;
          }
          // Retrying original request
          return apiClient(originalRequest);
        } else {
           throw new Error("Invalid token refresh payload");
        }
      } catch (err) {
        // If refresh fails, clear auth state and implicitly redirect to login
        Auth.clearTokens();
        if (typeof window !== "undefined") {
          window.location.href = "/en/login"; 
        }
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);
