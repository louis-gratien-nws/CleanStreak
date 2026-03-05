<script setup>
import { computed, onMounted } from 'vue';
import ProgressRing from '../components/ProgressRing.vue';
import StreakCard from '../components/StreakCard.vue';
import TaskCard from '../components/TaskCard.vue';
import { useTaskStore } from '../stores/useTaskStore';
import { useStreakStore } from '../stores/useStreakStore';
import { useAchievementStore } from '../stores/useAchievementStore';
import { useAuthStore } from '../stores/useAuthStore';
import { useToast } from '../composables/useToast';

const taskStore = useTaskStore();
const streakStore = useStreakStore();
const achievementStore = useAchievementStore();
const authStore = useAuthStore();
const { visible, message, type, showToast } = useToast();

const dailyTasks = computed(() => taskStore.dailyTasks.slice(0, 3));

async function completeTask(id) {
  try {
    const response = await taskStore.completeTask(id);
    streakStore.patchFromTaskCompletion(response.user);
    authStore.updateUser(response.user);
    achievementStore.mergeUnlocked(response.unlockedAchievements);

    if (response.unlockedAchievements?.length) {
      showToast(`Achievement unlocked: ${response.unlockedAchievements[0].title}`, 'success', 3200);
    } else {
      showToast('Task completed. Nice work!', 'success');
    }

    await streakStore.fetchStats();
  } catch (error) {
    showToast(error.response?.data?.message || 'Could not complete task', 'error');
  }
}

onMounted(async () => {
  await Promise.all([
    taskStore.fetchTasks(),
    streakStore.fetchStats(),
    achievementStore.fetchAchievements(),
  ]);
});
</script>

<template>
  <section class="screen-container space-y-5">
    <StreakCard :streak="streakStore.streak" :best-streak="streakStore.bestStreak" />

    <div class="grid gap-4 md:grid-cols-[1fr_1.2fr]">
      <div class="glass-panel p-5 text-center">
        <p class="text-sm text-gray-500">Today's Progress</p>
        <div class="mt-3">
          <ProgressRing :value="streakStore.dailyProgress.percent" />
        </div>
        <p class="mt-3 text-sm text-gray-600">
          {{ streakStore.dailyProgress.completed }} / {{ streakStore.dailyProgress.total }} daily tasks
        </p>
      </div>

      <div class="glass-panel p-5">
        <p class="text-sm text-gray-500">Your Progression</p>
        <h3 class="mt-2 text-2xl font-bold text-gray-900">Level {{ streakStore.level }}</h3>
        <p class="text-lg font-semibold text-accent">{{ streakStore.points }} points</p>
        <p class="mt-4 text-sm text-gray-500">Keep momentum to protect your streak and unlock rewards.</p>
      </div>
    </div>

    <div>
      <div class="mb-3 flex items-center justify-between">
        <h2 class="text-lg font-semibold">Daily Tasks</h2>
        <RouterLink to="/tasks" class="text-sm font-medium text-accent">View all</RouterLink>
      </div>
      <div class="grid gap-3">
        <TaskCard v-for="task in dailyTasks" :key="task._id" :task="task" @complete="completeTask" />
      </div>
    </div>

    <transition name="slide-fade">
      <div
        v-if="visible"
        class="fixed right-4 top-20 z-50 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg"
        :class="type === 'success' ? 'bg-accent' : 'bg-rose-500'"
      >
        {{ message }}
      </div>
    </transition>
  </section>
</template>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 250ms ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
