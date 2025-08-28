import { defineStore } from "pinia";
import { reactive, ref } from "vue";

export const useAuthStore = defineStore("authStore", () => {
  const user = reactive({});
  const isLoggedIn = ref(false);

  async function getUser() {
    const userData = await fetch("http://localhost:3000/users").then(async (res) => {
      const data = await res.json();
      return data;
    });
    return userData;
  }

  async function getUsername(id = "") {
    if (id === "") {
      return false;
    }
    const userData = await fetch(`http://localhost:3000/users/${id}`).then(async (res) => {
      const data = await res.json();
      return data;
    });
    return userData;
  }

  function login() {
    isLoggedIn.value = true;
    localStorage.setItem("user_id", user.id);
    localStorage.setItem("is_logged_in", isLoggedIn.value.toString());
  }

  function logout() {
    isLoggedIn.value = false;
    localStorage.removeItem("user_id");
    localStorage.removeItem("is_logged_in");
  }

  return { user, isLoggedIn, getUser, getUsername, login, logout };
});
