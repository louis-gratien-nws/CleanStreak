<script setup>
const props = defineProps({
  stats: { type: Object, default: () => ({}) },
});

const bars = [
  { label: 'Completed', key: 'completedTasks', color: 'bg-accent' },
  { label: 'Best Streak', key: 'bestStreak', color: 'bg-highlight' },
  { label: 'Level', key: 'level', color: 'bg-sky-400' },
];
</script>

<template>
  <section class="glass-panel p-5">
    <h3 class="text-lg font-semibold">Performance Snapshot</h3>
    <div class="mt-4 space-y-3">
      <div v-for="bar in bars" :key="bar.key">
        <div class="mb-1 flex justify-between text-xs text-gray-600">
          <span>{{ bar.label }}</span>
          <span>{{ stats?.[bar.key] || 0 }}</span>
        </div>
        <div class="h-2 w-full rounded-full bg-gray-200">
          <div
            class="h-2 rounded-full transition-all duration-700"
            :class="bar.color"
            :style="{ width: `${Math.min(((stats?.[bar.key] || 0) / Math.max(stats?.completedTasks || 1, 10)) * 100, 100)}%` }"
          />
        </div>
      </div>
    </div>
  </section>
</template>
