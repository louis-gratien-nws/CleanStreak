import api from './api';

export const statsService = {
  getStats() {
    return api.get('/stats');
  },
};
