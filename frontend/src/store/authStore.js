import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Helper to decode JWT and get expiration time
const getExpiryFromToken = (token) => {
  try {
    if (!token) return null;
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload);
    return payload.exp * 1000; // Return expiration in milliseconds
  } catch (error) {
    console.error('Error decoding token', error);
    return null;
  }
};

export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: null,
  expiresAt: null,
  loading: false,
  isInitialized: false,
  showRefreshedBadge: false,

  // Set new access token and update expiration time
  setAccessToken: (token, silent = false) => {
    const expiresAt = getExpiryFromToken(token);
    set({ 
      accessToken: token, 
      expiresAt,
      showRefreshedBadge: silent 
    });

    // Clear badge after 3 seconds
    if (silent) {
      setTimeout(() => {
        set({ showRefreshedBadge: false });
      }, 3000);
    }
  },

  login: async (email, password) => {
    set({ loading: true });
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password }, {
        withCredentials: true,
      });

      const { accessToken, user } = response.data;
      const expiresAt = getExpiryFromToken(accessToken);

      set({
        user,
        accessToken,
        expiresAt,
        loading: false,
        isInitialized: true,
      });
      return { success: true };
    } catch (error) {
      set({ loading: false });
      const message = error.response?.data?.message || 'Login failed';
      throw new Error(message);
    }
  },

  register: async (fullName, email, password, role) => {
    set({ loading: true });
    try {
      await axios.post(`${API_URL}/auth/register`, {
        fullName,
        email,
        password,
        role,
      });
      set({ loading: false });
      return { success: true };
    } catch (error) {
      set({ loading: false });
      const message = error.response?.data?.message || 'Registration failed';
      throw new Error(message);
    }
  },

  logout: async () => {
    try {
      // Best effort logout on server (ignores errors to ensure client state is cleared)
      await axios.post(`${API_URL}/auth/logout`, {}, {
        withCredentials: true,
      });
    } catch (e) {
      console.warn('Server logout failed:', e.message);
    }

    set({
      user: null,
      accessToken: null,
      expiresAt: null,
      isInitialized: true,
    });
  },

  checkAuth: async () => {
    try {
      // If we don't have an access token, try to refresh first (silent auto-login)
      let token = get().accessToken;
      if (!token) {
        const refreshResponse = await axios.post(`${API_URL}/auth/refresh`, {}, {
          withCredentials: true,
        });
        token = refreshResponse.data.accessToken;
        get().setAccessToken(token, false);
      }

      // Fetch user profile
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });

      set({
        user: response.data.user,
        isInitialized: true,
      });
    } catch (error) {
      set({
        user: null,
        accessToken: null,
        expiresAt: null,
        isInitialized: true,
      });
    }
  },
}));
