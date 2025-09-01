<template>
  <div class="new-todo-wrapper flex align-center gap-1">
    <input type="text" name="new-todo" id="new-todo" v-model.trim="newTodoValue" />
    <img src="../assets/icons/add.svg" alt="Add icon" @click="addTodo(newTodoValue)" />
    <select name="todo-type" id="todo-type" v-model="newTodoType">
      <option value="" disabled selected hidden>Escolha:</option>
      <option value="hobbies">Hobbies</option>
      <option value="studies">Estudos</option>
      <option value="tasks">Tarefas</option>
    </select>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useTodoStore } from "@/stores/todoStore";
import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "vue-router";

const todoStore = useTodoStore();
const authStore = useAuthStore();
const router = useRouter();

const newTodoValue = ref("Teste");
const newTodoType = ref("");

async function addTodo(value = "") {
  if (value === "") {
    return alert("Por favor insira o texto do todo antes de cria-lo");
  }
  if (newTodoType.value === "") {
    return alert("Por favor insira o tipo do todo");
  }
  const newTodo = {
    id: new Date().getTime().toString(),
    todoUserId: authStore.user.id,
    todoText: newTodoValue.value,
    todoType: newTodoType.value,
    isChecked: false,
  };
  todoStore.setData(newTodo);
  newTodoValue.value = "";
  newTodoType.value = "";
  router.push({ name: "list" });
}
</script>

<style scoped>
img {
  cursor: pointer;
}

.new-todo-wrapper {
  margin-top: 0.5rem;
}
</style>
