<script setup>
import { useAuthStore } from '../stores/useAuthStore';

const authStore = useAuthStore();
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-white/40 bg-white/70 backdrop-blur-md">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-8">
      <div>
        <h1 class="text-xl font-bold tracking-tight text-gray-900">CleanStreak</h1>
        <p class="text-xs text-gray-500">Keep your place clean, keep your streak alive</p>
      </div>
      <button
        v-if="authStore.isAuthenticated"
        class="rounded-xl bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600"
        @click="authStore.logout"
      >
        Logout
      </button>
    </div>
  </header>
</template>
