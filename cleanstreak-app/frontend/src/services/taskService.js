import api from './api';

export const taskService = {
  getAll() {
    return api.get('/tasks');
  },
  create(payload) {
    return api.post('/tasks', payload);
  },
  update(id, payload) {
    return api.put(`/tasks/${id}`, payload);
  },
  delete(id) {
    return api.delete(`/tasks/${id}`);
  },
  complete(id) {
    return api.post(`/tasks/${id}/complete`);
  },
};
