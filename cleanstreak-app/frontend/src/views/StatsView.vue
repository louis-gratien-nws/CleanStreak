<script setup>
import { onMounted } from 'vue';
import StatsChart from '../components/StatsChart.vue';
import { useStreakStore } from '../stores/useStreakStore';

const streakStore = useStreakStore();

onMounted(async () => {
  await streakStore.fetchStats();
});
</script>

<template>
  <section class="screen-container space-y-4">
    <header class="glass-panel p-5">
      <h2 class="text-2xl font-bold">Stats</h2>
      <p class="text-sm text-gray-500">Track your consistency and cleaning efficiency.</p>
    </header>

    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <article class="glass-panel p-4">
        <p class="text-xs text-gray-500">Total Tasks</p>
        <p class="mt-2 text-2xl font-bold">{{ streakStore.stats?.totalTasks || 0 }}</p>
      </article>
      <article class="glass-panel p-4">
        <p class="text-xs text-gray-500">Completed Tasks</p>
        <p class="mt-2 text-2xl font-bold">{{ streakStore.stats?.completedTasks || 0 }}</p>
      </article>
      <article class="glass-panel p-4">
        <p class="text-xs text-gray-500">Best Streak</p>
        <p class="mt-2 text-2xl font-bold">{{ streakStore.bestStreak }} 🔥</p>
      </article>
      <article class="glass-panel p-4">
        <p class="text-xs text-gray-500">Level</p>
        <p class="mt-2 text-2xl font-bold">{{ streakStore.level }}</p>
      </article>
    </div>

    <StatsChart :stats="streakStore.stats" />
  </section>
</template>
