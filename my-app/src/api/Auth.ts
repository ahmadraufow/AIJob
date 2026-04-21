"use client";

/**
 * Auth Utility for managing tokens in localStorage
 */
export const Auth = {
  getToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  },

  getRefreshToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("refreshToken");
  },

  saveTokens: (token: string, refreshToken: string) => {
    if (typeof window === "undefined") return;
    localStorage.setItem("token", token);
    localStorage.setItem("refreshToken", refreshToken);
  },

  clearTokens: () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
  },

  isAuthenticated: (): boolean => {
    const token = Auth.getToken();
    return !!token;
  }
};
