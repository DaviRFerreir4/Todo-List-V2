<template>
  <form class="grid gap-1" @submit.prevent="login" v-if="!authStore.isLoggedIn">
    <h2>Faça seu login</h2>
    <div class="input-wrapper grid gap-.5">
      <label for="login">Login:</label>
      <input type="text" name="login" id="login" v-model.trim="user" />
    </div>
    <div class="input-wrapper grid gap-.5">
      <label for="password">Senha:</label>
      <input type="password" name="password" id="password" v-model.trim="password" />
    </div>

    <button>Login</button>
  </form>
  <p v-else-if="authStore.isLoggedIn" class="already-logged-in">
    Você já está logado. Navegue pelo site ou deslogue para encerrar sua sessão
  </p>
</template>

<script setup>
import { useAuthStore } from "@/stores/authStore";
import { ref } from "vue";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const user = ref("");
const password = ref("");

async function login() {
  if (user.value === "" || password.value === "") {
    return alert("Indique o usuário e a senha antes de realizar o login");
  }
  const data = await authStore.getUser();
  if (data) {
    const [userDb] = data.filter(
      (userObj) => userObj.login === user.value && userObj.password === password.value
    );
    if (!userDb) {
      return alert("Usuário ou senha estão incorretos. Por favor, tente novamente");
    }
    authStore.user.username = userDb.username;
    authStore.user.id = userDb.id;
    authStore.login();
    router.push({ name: "create-todo" });
    alert("Login executado com sucesso");
  } else {
    return alert("Ocorreu um erro durante a autenticação do usuário. Tente novamente mais tarde");
  }
}
</script>

<style scoped>
h2 {
  text-align: center;
}

button {
  margin-top: 0.5rem;
  font-size: 1rem;
  padding-block: 0.25rem;
}

.already-logged-in {
  margin-top: 2rem;
  width: 70%;
  line-height: 140%;
  text-align: center;
}
</style>
