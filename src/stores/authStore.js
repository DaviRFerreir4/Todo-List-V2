import { defineStore } from "pinia";
import { reactive, ref } from "vue";

export const useAuthStore = defineStore("authStore", () => {
  const user = reactive({});
  const isLoggedIn = ref(false);

  async function getUser(name = "", password = "") {
    if (name === "" || password === "") {
      return false;
    }
    const userData = await fetch("http://localhost:3000/users").then(async (res) => {
      const data = await res.json();
      return data;
    });
    return userData;
  }

  function login() {
    isLoggedIn.value = true;
  }

  function logout() {
    isLoggedIn.value = false;
  }

  return { user, isLoggedIn, getUser, login, logout };
});
