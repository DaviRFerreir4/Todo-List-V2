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

router.beforeEach((to) => {
  const authStore = useAuthStore();
  if (to.name === "login" || to.name === "no-access") return true;
  if (!authStore.isLoggedIn) {
    return { name: "no-access" };
  }
});
