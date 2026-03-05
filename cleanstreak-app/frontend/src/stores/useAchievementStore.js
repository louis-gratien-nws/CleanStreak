import { defineStore } from 'pinia';
import { achievementService } from '../services/achievementService';

export const useAchievementStore = defineStore('achievements', {
  state: () => ({
    achievements: [],
    loading: false,
  }),
  getters: {
    unlocked: (state) => state.achievements.filter((item) => item.unlocked),
    locked: (state) => state.achievements.filter((item) => !item.unlocked),
  },
  actions: {
    async fetchAchievements() {
      this.loading = true;
      try {
        const { data } = await achievementService.getAll();
        this.achievements = data.achievements;
      } finally {
        this.loading = false;
      }
    },
    mergeUnlocked(events) {
      if (!events?.length) return;
      this.achievements = this.achievements.map((achievement) => {
        const event = events.find((e) => e.key === achievement.key);
        if (!event) return achievement;
        return {
          ...achievement,
          unlocked: true,
          unlockedAt: new Date().toISOString(),
        };
      });
    },
  },
});
