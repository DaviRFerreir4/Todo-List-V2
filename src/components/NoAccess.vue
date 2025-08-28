<template>
  <div>
    <h2>Você não está logado</h2>
    <p><router-link :to="{ name: 'login' }">Faça login</router-link> para ter acesso ao site</p>
  </div>
</template>

<style scoped>
h2 {
  margin-bottom: 1rem;
}

a {
  color: var(--link);
  text-decoration: underline;
}
</style>
