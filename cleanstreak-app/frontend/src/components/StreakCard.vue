<script setup>
defineProps({
  streak: { type: Number, default: 0 },
  bestStreak: { type: Number, default: 0 },
});
</script>

<template>
  <section class="glass-panel animate-pop p-5">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-gray-500">Current Streak</p>
        <h2 class="mt-1 text-3xl font-bold text-gray-900">{{ streak }} <span class="text-xl">🔥</span></h2>
      </div>
      <div class="rounded-2xl bg-highlight/20 px-4 py-2 text-right">
        <p class="text-xs text-gray-600">Best</p>
        <p class="text-lg font-semibold text-gray-900">{{ bestStreak }} 🔥</p>
      </div>
    </div>
  </section>
</template>
