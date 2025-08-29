<template>
  <div>
    <h2>Está URL não existe</h2>
    <p v-if="authStore.isLoggedIn">Continue navegando através da barra de navegação</p>
    <p v-else>
      <router-link :to="{ name: 'login' }">Faça login</router-link> para ter acesso ao site
    </p>
  </div>
</template>

<script setup>
import { useAuthStore } from "@/stores/authStore";

const authStore = useAuthStore();
</script>

<style scoped>
h2 {
  margin-block: 2rem 1rem;
  text-align: center;
}
</style>
