<script setup>
import { computed, onMounted, ref } from 'vue';
import AddTaskModal from '../components/AddTaskModal.vue';
import TaskCard from '../components/TaskCard.vue';
import { useTaskStore } from '../stores/useTaskStore';
import { useStreakStore } from '../stores/useStreakStore';
import { useAchievementStore } from '../stores/useAchievementStore';
import { useAuthStore } from '../stores/useAuthStore';
import { useToast } from '../composables/useToast';

const taskStore = useTaskStore();
const streakStore = useStreakStore();
const achievementStore = useAchievementStore();
const authStore = useAuthStore();
const { visible, message, type, showToast } = useToast();

const modalOpen = ref(false);
const editingTask = ref(null);

const sortedTasks = computed(() => taskStore.tasks);

function openCreateModal() {
  editingTask.value = null;
  modalOpen.value = true;
}

function openEditModal(task) {
  editingTask.value = task;
  modalOpen.value = true;
}

async function saveTask(payload) {
  if (editingTask.value) {
    await taskStore.updateTask(editingTask.value._id, payload);
    showToast('Task updated', 'success');
  } else {
    await taskStore.createTask(payload);
    showToast('Task created', 'success');
  }
  modalOpen.value = false;
}

async function deleteTask(id) {
  await taskStore.deleteTask(id);
  showToast('Task deleted', 'success');
}

async function completeTask(id) {
  try {
    const response = await taskStore.completeTask(id);
    streakStore.patchFromTaskCompletion(response.user);
    authStore.updateUser(response.user);
    achievementStore.mergeUnlocked(response.unlockedAchievements);

    if (response.unlockedAchievements?.length) {
      showToast(`Achievement unlocked: ${response.unlockedAchievements[0].title}`, 'success', 3200);
    } else {
      showToast('Task completed', 'success');
    }

    await streakStore.fetchStats();
  } catch (error) {
    showToast(error.response?.data?.message || 'Task already completed today', 'error');
  }
}

onMounted(async () => {
  await taskStore.fetchTasks();
});
</script>

<template>
  <section class="screen-container space-y-4">
    <div class="glass-panel flex items-center justify-between p-4">
      <div>
        <h2 class="text-xl font-bold">Tasks</h2>
        <p class="text-sm text-gray-500">Manage daily and one-shot chores</p>
      </div>
      <button class="rounded-2xl bg-accent px-4 py-2 text-sm font-semibold text-white" @click="openCreateModal">+ Add</button>
    </div>

    <div class="grid gap-3">
      <TaskCard
        v-for="task in sortedTasks"
        :key="task._id"
        :task="task"
        @complete="completeTask"
        @edit="openEditModal"
        @delete="deleteTask"
      />
    </div>

    <AddTaskModal
      :open="modalOpen"
      :model-value="editingTask"
      @close="modalOpen = false"
      @save="saveTask"
    />

    <transition name="slide-fade">
      <div
        v-if="visible"
        class="fixed right-4 top-20 z-50 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg"
        :class="type === 'success' ? 'bg-accent' : 'bg-rose-500'"
      >
        {{ message }}
      </div>
    </transition>
  </section>
</template>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 250ms ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
