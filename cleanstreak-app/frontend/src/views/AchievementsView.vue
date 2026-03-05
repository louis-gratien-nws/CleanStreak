<script setup>
import { onMounted } from 'vue';
import AchievementCard from '../components/AchievementCard.vue';
import { useAchievementStore } from '../stores/useAchievementStore';

const achievementStore = useAchievementStore();

onMounted(async () => {
  await achievementStore.fetchAchievements();
});
</script>

<template>
  <section class="screen-container space-y-5">
    <header class="glass-panel p-5">
      <h2 class="text-2xl font-bold">Achievements</h2>
      <p class="text-sm text-gray-500">Unlock rewards, collect points, and celebrate progress.</p>
    </header>

    <div>
      <h3 class="mb-3 text-lg font-semibold">Unlocked</h3>
      <div class="grid gap-3 md:grid-cols-2">
        <AchievementCard
          v-for="achievement in achievementStore.unlocked"
          :key="achievement._id"
          :achievement="achievement"
        />
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-lg font-semibold">Locked</h3>
      <div class="grid gap-3 md:grid-cols-2">
        <AchievementCard
          v-for="achievement in achievementStore.locked"
          :key="achievement._id"
          :achievement="achievement"
        />
      </div>
    </div>
  </section>
</template>
