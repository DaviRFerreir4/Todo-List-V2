<template>
  <div class="container">
    <HeaderApp></HeaderApp>
    <TodoNavbar></TodoNavbar>
    <router-view></router-view>
  </div>
</template>

<script setup>
import HeaderApp from "./components/HeaderApp.vue";
import TodoNavbar from "./components/TodoNavbar.vue";
</script>

<style scoped>
.container {
  width: 30rem;
  margin-inline: auto;
  display: grid;
  gap: 1.5rem;
  justify-items: center;
  margin-top: 3rem;
}
</style>
