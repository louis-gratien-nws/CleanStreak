<script setup>
defineProps({
  achievement: { type: Object, required: true },
});
</script>

<template>
  <article
    class="glass-panel p-4 transition duration-300"
    :class="achievement.unlocked ? 'border-accent/30' : 'opacity-75 grayscale-[0.15]'"
  >
    <div class="flex items-center gap-3">
      <div
        class="flex h-12 w-12 items-center justify-center rounded-2xl text-xl"
        :class="achievement.unlocked ? 'bg-accent/20 text-accent' : 'bg-gray-100 text-gray-400'"
      >
        {{ achievement.unlocked ? '🏆' : '🔒' }}
      </div>
      <div>
        <h3 class="font-semibold text-gray-900">{{ achievement.title }}</h3>
        <p class="text-sm text-gray-500">{{ achievement.description }}</p>
      </div>
    </div>
    <p class="mt-3 text-xs font-medium" :class="achievement.unlocked ? 'text-accent' : 'text-gray-500'">
      +{{ achievement.pointsReward }} bonus points
    </p>
  </article>
</template>
