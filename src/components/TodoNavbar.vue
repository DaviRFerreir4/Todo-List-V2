<template>
  <div class="navbar">
    <router-link :to="{ name: 'home' }">Create a new todo</router-link>
    <router-link :to="{ name: 'list' }">Create a new todo</router-link>
  </div>
</template>

<script setup></script>

<style>
.navbar {
  display: flex;
  gap: 1rem;
}
a {
  color: white;
  text-decoration: none;
}
</style>
