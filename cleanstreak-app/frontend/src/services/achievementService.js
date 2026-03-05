import api from './api';

export const achievementService = {
  getAll() {
    return api.get('/achievements');
  },
  getUserAchievements() {
    return api.get('/user/achievements');
  },
};
