import { defineStore } from 'pinia';
import { statsService } from '../services/statsService';

export const useStreakStore = defineStore('streak', {
  state: () => ({
    stats: null,
    loading: false,
  }),
  getters: {
    streak: (state) => state.stats?.streak || 0,
    bestStreak: (state) => state.stats?.bestStreak || 0,
    points: (state) => state.stats?.points || 0,
    level: (state) => state.stats?.level || 1,
    dailyProgress: (state) => state.stats?.dailyProgress || { completed: 0, total: 0, percent: 0 },
  },
  actions: {
    async fetchStats() {
      this.loading = true;
      try {
        const { data } = await statsService.getStats();
        this.stats = data.stats;
      } finally {
        this.loading = false;
      }
    },
    patchFromTaskCompletion(userPayload) {
      if (!this.stats) return;
      this.stats = {
        ...this.stats,
        streak: userPayload.streak,
        bestStreak: userPayload.bestStreak,
        points: userPayload.points,
        level: userPayload.level,
      };
    },
  },
});
