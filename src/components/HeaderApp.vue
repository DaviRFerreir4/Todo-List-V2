<template>
  <header><h1>TODO list</h1></header>
  <div v-if="authStore.isLoggedIn" class="username">Olá {{ authStore.user.username.name }}</div>
  <TodoNavbar v-if="authStore.isLoggedIn"></TodoNavbar>
</template>

<script setup>
import { useAuthStore } from "@/stores/authStore";
import TodoNavbar from "./TodoNavbar.vue";

const authStore = useAuthStore();
</script>

<style scoped>
.username {
  margin-right: 5.5rem;
}
</style>
