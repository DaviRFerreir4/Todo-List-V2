import NewTodo from "@/components/NewTodo.vue";
import TodoList from "@/components/TodoList.vue";
import { createRouter, createWebHistory } from "vue-router";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: NewTodo,
    },
    {
      path: "/todos",
      name: "list",
      component: TodoList,
    },
  ],
});
