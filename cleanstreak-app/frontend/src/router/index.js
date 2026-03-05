import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/useAuthStore';
import AuthView from '../views/AuthView.vue';
import DashboardView from '../views/DashboardView.vue';
import TasksView from '../views/TasksView.vue';
import AchievementsView from '../views/AchievementsView.vue';
import StatsView from '../views/StatsView.vue';
import ProfileView from '../views/ProfileView.vue';

const routes = [
  { path: '/auth', name: 'auth', component: AuthView, meta: { guestOnly: true } },
  { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/tasks', name: 'tasks', component: TasksView, meta: { requiresAuth: true } },
  {
    path: '/achievements',
    name: 'achievements',
    component: AchievementsView,
    meta: { requiresAuth: true },
  },
  { path: '/stats', name: 'stats', component: StatsView, meta: { requiresAuth: true } },
  { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (!authStore.user && authStore.token) {
    await authStore.fetchMe();
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return '/auth';
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return '/';
  }

  return true;
});

export default router;
