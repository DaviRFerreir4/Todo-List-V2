<template>
  <header><h1>TODO list</h1></header>
  <TodoNavbar v-if="authStore.isLoggedIn"></TodoNavbar>
</template>

<script setup>
import { useAuthStore } from "@/stores/authStore";
import TodoNavbar from "./TodoNavbar.vue";

const authStore = useAuthStore();
</script>

<style scoped></style>
