import LoginScreen from "@/components/LoginScreen.vue";
import NewTodo from "@/components/NewTodo.vue";
import NoAccess from "@/components/NoAccess.vue";
import NotFound from "@/components/NotFound.vue";
import TodoList from "@/components/TodoList.vue";
import { useAuthStore } from "@/stores/authStore";
import { createRouter, createWebHistory } from "vue-router";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: { name: "login" },
    },
    {
      path: "/createTodo",
      name: "create-todo",
      component: NewTodo,
    },
    {
      path: "/todos",
      name: "list",
      component: TodoList,
    },
    {
      path: "/login",
      name: "login",
      component: LoginScreen,
    },
    {
      path: "/noAccess",
      name: "no-access",
      component: NoAccess,
    },
    {
      path: "/:catchAll(.*)",
      name: "not-found",
      component: NotFound,
    },
  ],
});

router.beforeEach(async (to) => {
  function getCookie(name) {
    const cDecoded = decodeURIComponent(document.cookie);
    const cArray = cDecoded.split("; ");
    let result = null;
    cArray.forEach((element) => {
      if (element.indexOf(name) == 0) {
        result = element.substring(name.length + 1);
      }
    });
    return result;
  }

  const authStore = useAuthStore();
  if (authStore.isLoggedIn) return true;
  if (getCookie("is_logged_in") && getCookie("user_id")) {
    const data = await authStore.getUser();
    if (data) {
      const [userDb] = data.filter((userObj) => userObj.id === getCookie("user_id"));
      authStore.user.username = userDb.username;
      authStore.user.id = userDb.id;
      authStore.login();
    }
  } else if (to.name === "login" || to.name === "no-access") {
    authStore.logout();
    return true;
  } else {
    authStore.logout();
    return { name: "no-access" };
  }
});
