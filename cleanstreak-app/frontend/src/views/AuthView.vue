<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/useAuthStore';

const authStore = useAuthStore();
const router = useRouter();
const mode = ref('login');

const form = reactive({
  username: '',
  email: '',
  password: '',
});

async function submit() {
  try {
    if (mode.value === 'login') {
      await authStore.login({ email: form.email, password: form.password });
    } else {
      await authStore.register({
        username: form.username,
        email: form.email,
        password: form.password,
      });
    }
    router.push('/');
  } catch {
    // error handled by store
  }
}
</script>

<template>
  <section class="screen-container flex min-h-screen items-center justify-center">
    <div class="glass-panel w-full max-w-md p-6">
      <h2 class="text-2xl font-bold text-gray-900">{{ mode === 'login' ? 'Welcome Back' : 'Create Account' }}</h2>
      <p class="mt-1 text-sm text-gray-500">Gamify your cleaning routine with streaks and rewards.</p>

      <div class="mt-4 grid grid-cols-2 rounded-2xl bg-gray-100 p-1 text-sm">
        <button class="rounded-xl py-2" :class="mode === 'login' ? 'bg-white shadow' : ''" @click="mode = 'login'">Login</button>
        <button class="rounded-xl py-2" :class="mode === 'register' ? 'bg-white shadow' : ''" @click="mode = 'register'">Register</button>
      </div>

      <form class="mt-5 space-y-3" @submit.prevent="submit">
        <input
          v-if="mode === 'register'"
          v-model="form.username"
          type="text"
          placeholder="Username"
          class="w-full rounded-2xl border border-gray-200 bg-white/90 px-4 py-2"
        />
        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          class="w-full rounded-2xl border border-gray-200 bg-white/90 px-4 py-2"
        />
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="w-full rounded-2xl border border-gray-200 bg-white/90 px-4 py-2"
        />

        <p v-if="authStore.error" class="text-sm text-rose-600">{{ authStore.error }}</p>

        <button class="w-full rounded-2xl bg-accent py-2.5 font-semibold text-white" :disabled="authStore.loading">
          {{ authStore.loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account' }}
        </button>
      </form>
    </div>
  </section>
</template>
