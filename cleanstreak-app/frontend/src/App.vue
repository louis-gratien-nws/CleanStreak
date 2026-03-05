<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Navbar from './components/Navbar.vue';
import BottomNavigation from './components/BottomNavigation.vue';

const route = useRoute();
const showNav = computed(() => route.path !== '/auth');
</script>

<template>
  <div class="min-h-screen">
    <Navbar v-if="showNav" />
    <main>
      <RouterView />
    </main>
    <BottomNavigation v-if="showNav" />
  </div>
</template>
