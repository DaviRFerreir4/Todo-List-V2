<template>
  <ul v-if="todoStore.view === 'all'">
    <li v-for="todo in todoStore.todoList" :key="todo.id">
      <TodoElement
        :id="todo.id"
        :todoText="todo.todoText"
        :isChecked="todo.isChecked"
      ></TodoElement>
    </li>
  </ul>
  <ul v-else-if="todoStore.view === 'completed'">
    <li
      v-for="todo in todoStore.todoList.filter((todo) => {
        return todo.isChecked;
      })"
      :key="todo.id"
    >
      <TodoElement
        :id="todo.id"
        :todoText="todo.todoText"
        :isChecked="todo.isChecked"
      ></TodoElement>
    </li>
  </ul>
  <ul v-else-if="todoStore.view === 'active'">
    <li
      v-for="todo in todoStore.todoList.filter((todo) => {
        return !todo.isChecked;
      })"
      :key="todo.id"
    >
      <TodoElement
        :id="todo.id"
        :todoText="todo.todoText"
        :isChecked="todo.isChecked"
      ></TodoElement>
    </li>
  </ul>
  <TodoFeatures></TodoFeatures>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import { useTodoStore } from "@/stores/todoStore";
import TodoElement from "./TodoElement.vue";
import TodoFeatures from "./TodoFeatures.vue";

const todoStore = useTodoStore();

onMounted(async () => {
  const data = await todoStore.getData();
  data.forEach((todo) => {
    todoStore.todoList.push(todo);
  });
});

onUnmounted(() => {
  todoStore.todoList.splice(0, todoStore.todoList.length);
});
</script>

<style scoped>
ul {
  list-style: none;
}

li + li {
  margin-top: 0.25rem;
}
</style>
