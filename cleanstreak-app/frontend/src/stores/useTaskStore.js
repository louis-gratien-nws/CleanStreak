import { defineStore } from 'pinia';
import { taskService } from '../services/taskService';

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: [],
    loading: false,
    error: null,
    lastUnlockedAchievements: [],
  }),
  getters: {
    dailyTasks: (state) => state.tasks.filter((task) => task.isDaily),
    completedTodayCount: (state) => {
      const today = new Date();
      return state.tasks.filter((task) => {
        if (!task.lastCompletedAt) return false;
        const d = new Date(task.lastCompletedAt);
        return (
          d.getFullYear() === today.getFullYear() &&
          d.getMonth() === today.getMonth() &&
          d.getDate() === today.getDate()
        );
      }).length;
    },
  },
  actions: {
    async fetchTasks() {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await taskService.getAll();
        this.tasks = data.tasks;
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load tasks';
      } finally {
        this.loading = false;
      }
    },
    async createTask(payload) {
      const { data } = await taskService.create(payload);
      this.tasks.unshift(data.task);
    },
    async updateTask(id, payload) {
      const { data } = await taskService.update(id, payload);
      const index = this.tasks.findIndex((task) => task._id === id);
      if (index !== -1) this.tasks[index] = data.task;
    },
    async deleteTask(id) {
      await taskService.delete(id);
      this.tasks = this.tasks.filter((task) => task._id !== id);
    },
    async completeTask(id) {
      const { data } = await taskService.complete(id);
      const index = this.tasks.findIndex((task) => task._id === id);
      if (index !== -1) this.tasks[index] = data.task;
      this.lastUnlockedAchievements = data.unlockedAchievements || [];
      return data;
    },
    clearAchievementEvents() {
      this.lastUnlockedAchievements = [];
    },
  },
});
