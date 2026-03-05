<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();

const tabs = [
  { label: 'Home', to: '/', icon: '🏠' },
  { label: 'Tasks', to: '/tasks', icon: '🧹' },
  { label: 'Awards', to: '/achievements', icon: '🏆' },
  { label: 'Stats', to: '/stats', icon: '📊' },
  { label: 'Profile', to: '/profile', icon: '👤' },
];
</script>

<template>
  <nav class="fixed bottom-0 left-0 right-0 z-40 border-t border-white/50 bg-white/80 backdrop-blur-xl md:hidden">
    <div class="mx-auto flex max-w-md justify-around py-2">
      <RouterLink
        v-for="tab in tabs"
        :key="tab.to"
        :to="tab.to"
        class="flex flex-col items-center rounded-xl px-3 py-1 text-xs"
        :class="route.path === tab.to ? 'text-accent' : 'text-gray-500'"
      >
        <span>{{ tab.icon }}</span>
        <span>{{ tab.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>
