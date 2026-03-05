import { defineStore } from 'pinia';
import { authService } from '../services/authService';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('cleanstreak_token') || null,
    loading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },
  actions: {
    setSession({ user, token }) {
      this.user = user;
      this.token = token;
      localStorage.setItem('cleanstreak_token', token);
    },
    clearSession() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('cleanstreak_token');
    },
    async register(payload) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await authService.register(payload);
        this.setSession(data);
      } catch (error) {
        this.error = error.response?.data?.message || 'Registration failed';
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async login(payload) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await authService.login(payload);
        this.setSession(data);
      } catch (error) {
        this.error = error.response?.data?.message || 'Login failed';
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async fetchMe() {
      if (!this.token) return;
      try {
        const { data } = await authService.me();
        this.user = data.user;
      } catch {
        this.clearSession();
      }
    },
    logout() {
      this.clearSession();
    },
    updateUser(partial) {
      this.user = { ...this.user, ...partial };
    },
  },
});
