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

  function setCookie(name, value, daysToLive) {
    const date = new Date();
    date.setTime(date.getTime() + daysToLive * 24 * 60 * 60 * 1000);
    let expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${value}; ${expires}; path=/`;
  }

  function deleteCookie(name) {
    setCookie(name, null, null);
  }

  function login() {
    isLoggedIn.value = true;
    setCookie("user_id", user.id, 10);
    setCookie("is_logged_in", isLoggedIn.value.toString(), 10);
  }

  function logout() {
    isLoggedIn.value = false;
    deleteCookie("user_id");
    deleteCookie("is_logged_in");
  }

  return { user, isLoggedIn, getUser, getUsername, login, logout };
});
