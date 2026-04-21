import { create } from "zustand";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { apiClient } from "@/api/client";
import { Auth } from "@/api/Auth";

interface UserInfo {
  id: string; // The backend likely uses an integer mapping or string for the sub claim
  email: string;
  role: string;
  exp: number; // Expiry timestamp
}

interface AuthState {
  isAuthenticated: boolean;
  user: UserInfo | null;
  isLoading: boolean;
  loginState: (token: string, refreshToken: string) => void;
  logoutState: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  isLoading: true, // starts loading until we check localStorage

  loginState: (token: string, refreshToken: string) => {
    Auth.saveTokens(token, refreshToken);

    try {
      const decoded = jwtDecode<JwtPayload & { nameid?: string; sub?: string; email: string; role?: string; exp: number }>(token);
      set({
        isAuthenticated: true,
        user: {
          id: (decoded.nameid || decoded.sub) as string,
          email: decoded.email,
          role: decoded.role || "User",
          exp: decoded.exp,
        },
        isLoading: false,
      });
    } catch {
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },

  logoutState: async () => {
    try {
        // Optional: Notify backend to invalidate refresh token
        await apiClient.post('/Auth/logout');
    } catch {
      // ignore
    }
    Auth.clearTokens();
    set({ isAuthenticated: false, user: null, isLoading: false });
  },

  checkAuth: () => {
    if (typeof window === "undefined") {
      set({ isLoading: false });
      return;
    }

    const token = Auth.getToken();
    if (!token) {
      set({ isAuthenticated: false, user: null, isLoading: false });
      return;
    }

    try {
      const decoded = jwtDecode<JwtPayload & { nameid?: string; sub?: string; email: string; role?: string; exp: number }>(token);
      if (decoded.exp * 1000 < Date.now()) {
        // App will rely on Axios intercepter to attempt refresh, but UI state goes to idle.
      }
      set({
        isAuthenticated: true,
        user: {
          id: (decoded.nameid || decoded.sub) as string,
          email: decoded.email,
          role: decoded.role || "User",
          exp: decoded.exp,
        },
        isLoading: false,
      });
    } catch {
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },
}));
