<template>
  <div class="navbar">
    <router-link :to="{ name: 'create-todo' }">Create a new todo</router-link>
    <router-link :to="{ name: 'list' }">List todos</router-link>
    <span @click="logoutUser">Logout</span>
  </div>
</template>

<script setup>
import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

function logoutUser() {
  authStore.logout();
  router.push({ name: "login" });
}
</script>

<style scoped>
.navbar {
  display: flex;
  gap: 1rem;
}

a {
  color: white;
  text-decoration: none;
  transition: color 0.35s;

  &:hover {
    color: var(--link);
  }
}

span {
  cursor: pointer;
  color: rgb(193, 15, 15);
}
</style>
