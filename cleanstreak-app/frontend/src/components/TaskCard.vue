<script setup>
import { computed } from 'vue';

const props = defineProps({
  task: { type: Object, required: true },
});

const emit = defineEmits(['complete', 'edit', 'delete']);

const difficultyClasses = computed(() => {
  const map = {
    easy: 'bg-emerald-100 text-emerald-700',
    medium: 'bg-amber-100 text-amber-700',
    hard: 'bg-rose-100 text-rose-700',
  };
  return map[props.task.difficulty] || map.easy;
});

const completedToday = computed(() => {
  if (!props.task.lastCompletedAt) return false;
  const d = new Date(props.task.lastCompletedAt);
  const now = new Date();
  return d.toDateString() === now.toDateString();
});
</script>

<template>
  <article class="glass-panel p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-base font-semibold text-gray-900">{{ task.title }}</h3>
        <p class="mt-1 text-sm text-gray-500">{{ task.description || 'No description' }}</p>
      </div>
      <span class="rounded-full px-2 py-1 text-xs font-semibold" :class="difficultyClasses">{{ task.difficulty }}</span>
    </div>

    <div class="mt-4 flex items-center justify-between">
      <div class="text-sm text-gray-700">
        <span class="font-medium text-accent">+{{ task.points }} pts</span>
        <span class="ml-2 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
          {{ task.isDaily ? 'Daily' : 'One-shot' }}
        </span>
      </div>
      <div class="flex gap-2">
        <button
          class="rounded-xl border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600"
          @click="emit('edit', task)"
        >
          Edit
        </button>
        <button
          class="rounded-xl border border-rose-200 px-3 py-1 text-xs font-medium text-rose-600"
          @click="emit('delete', task._id)"
        >
          Delete
        </button>
      </div>
    </div>

    <button
      class="mt-4 w-full rounded-2xl py-2 text-sm font-semibold text-white transition"
      :class="completedToday ? 'bg-gray-300' : 'bg-accent hover:bg-emerald-600 active:scale-[0.99]'"
      :disabled="completedToday"
      @click="emit('complete', task._id)"
    >
      {{ completedToday ? 'Completed today' : 'Mark as completed' }}
    </button>
  </article>
</template>
