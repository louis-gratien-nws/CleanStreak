<script setup>
import { reactive, watch } from 'vue';
import { z } from 'zod';

const props = defineProps({
  open: { type: Boolean, default: false },
  modelValue: { type: Object, default: null },
});

const emit = defineEmits(['close', 'save']);

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().max(300),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  isDaily: z.boolean(),
});

const form = reactive({
  title: '',
  description: '',
  difficulty: 'easy',
  isDaily: true,
});

const errors = reactive({
  title: '',
});

watch(
  () => props.modelValue,
  (task) => {
    form.title = task?.title || '';
    form.description = task?.description || '';
    form.difficulty = task?.difficulty || 'easy';
    form.isDaily = task?.isDaily ?? true;
  },
  { immediate: true }
);

function submit() {
  errors.title = '';
  try {
    const payload = schema.parse({ ...form });
    emit('save', payload);
  } catch (error) {
    errors.title = error?.errors?.[0]?.message || 'Invalid form';
  }
}
</script>

<template>
  <transition name="fade">
    <div v-if="open" class="fixed inset-0 z-50 flex items-end bg-black/25 p-4 md:items-center md:justify-center">
      <div class="glass-panel w-full max-w-md animate-pop p-5">
        <h3 class="text-lg font-semibold">{{ modelValue ? 'Edit Task' : 'Add New Task' }}</h3>

        <div class="mt-4 space-y-3">
          <input
            v-model="form.title"
            class="w-full rounded-2xl border border-gray-200 bg-white/90 px-4 py-2 text-sm"
            placeholder="Task title"
          />
          <p v-if="errors.title" class="text-xs text-rose-600">{{ errors.title }}</p>

          <textarea
            v-model="form.description"
            class="w-full rounded-2xl border border-gray-200 bg-white/90 px-4 py-2 text-sm"
            rows="3"
            placeholder="Description"
          />

          <select v-model="form.difficulty" class="w-full rounded-2xl border border-gray-200 bg-white/90 px-4 py-2 text-sm">
            <option value="easy">easy (10 pts)</option>
            <option value="medium">medium (20 pts)</option>
            <option value="hard">hard (40 pts)</option>
          </select>

          <label class="flex items-center gap-2 text-sm text-gray-700">
            <input v-model="form.isDaily" type="checkbox" class="h-4 w-4 rounded border-gray-300" />
            Daily task
          </label>
        </div>

        <div class="mt-5 flex gap-3">
          <button class="flex-1 rounded-2xl border border-gray-200 py-2 text-sm font-medium" @click="emit('close')">Cancel</button>
          <button class="flex-1 rounded-2xl bg-accent py-2 text-sm font-semibold text-white" @click="submit">Save</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
