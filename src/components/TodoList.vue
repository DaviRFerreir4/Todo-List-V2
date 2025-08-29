<template>
  <div class="grid gap-.5">
    <label for="show-todo-type">Escolha o tipo do todo</label>
    <select name="show-todo-type" id="show-todo-type" v-model="showTodoType">
      <option value="all">Todos tipos</option>
      <option value="hobbies">Hobbies</option>
      <option value="studies">Estudos</option>
      <option value="tasks">Tarefas</option>
    </select>
  </div>
  <div v-if="showTodoType === 'all'" class="lists-container">
    <ul v-if="todoStore.view === 'all'">
      <li
        v-for="todo in todoStore.todoList.filter((todo) => todo.todoUserId === authStore.user.id)"
        :key="todo.id"
      >
        <TodoElement
          :id="todo.id"
          :todoText="todo.todoText"
          :isChecked="todo.isChecked"
          :todoType="todo.todoType"
        ></TodoElement>
      </li>
    </ul>
    <ul v-else-if="todoStore.view === 'completed'">
      <li
        v-for="todo in todoStore.todoList.filter(
          (todo) => todo.isChecked && todo.todoUserId === authStore.user.id
        )"
        :key="todo.id"
      >
        <TodoElement
          :id="todo.id"
          :todoText="todo.todoText"
          :isChecked="todo.isChecked"
          :todoType="todo.todoType"
        ></TodoElement>
      </li>
    </ul>
    <ul v-else-if="todoStore.view === 'active'">
      <li
        v-for="todo in todoStore.todoList.filter(
          (todo) => !todo.isChecked && todo.todoUserId === authStore.user.id
        )"
        :key="todo.id"
      >
        <TodoElement
          :id="todo.id"
          :todoText="todo.todoText"
          :isChecked="todo.isChecked"
          :todoType="todo.todoType"
        ></TodoElement>
      </li>
    </ul>
  </div>
  <div v-else>
    <ul v-if="todoStore.view === 'all'">
      <li
        v-for="todo in todoStore.todoList.filter(
          (todo) => todo.todoType === showTodoType && todo.todoUserId === authStore.user.id
        )"
        :key="todo.id"
      >
        <TodoElement
          :id="todo.id"
          :todoText="todo.todoText"
          :isChecked="todo.isChecked"
          :todoType="todo.todoType"
        ></TodoElement>
      </li>
    </ul>
    <ul v-else-if="todoStore.view === 'completed'">
      <li
        v-for="todo in todoStore.todoList.filter(
          (todo) =>
            todo.isChecked &&
            todo.todoType === showTodoType &&
            todo.todoUserId === authStore.user.id
        )"
        :key="todo.id"
      >
        <TodoElement
          :id="todo.id"
          :todoText="todo.todoText"
          :isChecked="todo.isChecked"
          :todoType="todo.todoType"
        ></TodoElement>
      </li>
    </ul>
    <ul v-else-if="todoStore.view === 'active'">
      <li
        v-for="todo in todoStore.todoList.filter(
          (todo) =>
            !todo.isChecked &&
            todo.todoType === showTodoType &&
            todo.todoUserId === authStore.user.id
        )"
        :key="todo.id"
      >
        <TodoElement
          :id="todo.id"
          :todoText="todo.todoText"
          :isChecked="todo.isChecked"
          :todoType="todo.todoType"
        ></TodoElement>
      </li>
    </ul>
  </div>
  <TodoFeatures :todoType="showTodoType"></TodoFeatures>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useTodoStore } from "@/stores/todoStore";
import { useAuthStore } from "@/stores/authStore";
import TodoElement from "./TodoElement.vue";
import TodoFeatures from "./TodoFeatures.vue";

const todoStore = useTodoStore();
const authStore = useAuthStore();
const showTodoType = ref("all");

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
.lists-container {
  height: 10rem;
  overflow-y: scroll;
  scrollbar-color: var(--font-color) transparent;
}

ul {
  list-style: none;
}

li + li {
  margin-top: 0.25rem;
}
</style>
