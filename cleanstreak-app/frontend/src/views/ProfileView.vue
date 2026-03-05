<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '../stores/useAuthStore';
import { useStreakStore } from '../stores/useStreakStore';
import { useAchievementStore } from '../stores/useAchievementStore';

const authStore = useAuthStore();
const streakStore = useStreakStore();
const achievementStore = useAchievementStore();

onMounted(async () => {
  await Promise.all([streakStore.fetchStats(), achievementStore.fetchAchievements(), authStore.fetchMe()]);
});
</script>

<template>
  <section class="screen-container space-y-4">
    <div class="glass-panel p-5">
      <h2 class="text-2xl font-bold">Profile</h2>
      <p class="mt-1 text-sm text-gray-500">Your CleanStreak identity and milestones.</p>

      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <div class="rounded-2xl bg-gray-50 p-3">
          <p class="text-xs text-gray-500">Username</p>
          <p class="text-lg font-semibold">{{ authStore.user?.username || 'Guest' }}</p>
        </div>
        <div class="rounded-2xl bg-gray-50 p-3">
          <p class="text-xs text-gray-500">Email</p>
          <p class="text-lg font-semibold">{{ authStore.user?.email || '-' }}</p>
        </div>
        <div class="rounded-2xl bg-gray-50 p-3">
          <p class="text-xs text-gray-500">Level</p>
          <p class="text-lg font-semibold">{{ streakStore.level }}</p>
        </div>
        <div class="rounded-2xl bg-gray-50 p-3">
          <p class="text-xs text-gray-500">Points</p>
          <p class="text-lg font-semibold">{{ streakStore.points }}</p>
        </div>
      </div>
    </div>

    <div class="glass-panel p-5">
      <h3 class="text-lg font-semibold">Achievements</h3>
      <p class="mt-1 text-sm text-gray-500">{{ achievementStore.unlocked.length }} unlocked</p>
      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-for="achievement in achievementStore.unlocked"
          :key="achievement._id"
          class="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent"
        >
          {{ achievement.title }}
        </span>
      </div>
    </div>
  </section>
</template>
