<template>
  <div class="new-todo-wrapper flex align-center gap-1">
    <input type="text" name="new-todo" id="new-todo" v-model.trim="newTodoValue" />
    <img src="../assets/icons/add.svg" alt="Add icon" @click="addTodo(newTodoValue)" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useTodoStore } from "@/stores/todoStore";

const todoStore = useTodoStore();

const newTodoValue = ref("Teste");

async function addTodo(value = "") {
  if (value === "") {
    return alert("Por favor insira o texto do todo antes de cria-lo");
  }
  const newTodo = {
    id: new Date().getTime().toString(),
    todoText: newTodoValue.value,
    isChecked: false,
  };
  todoStore.setData(newTodo);
  newTodoValue.value = "";
}
</script>

<style scoped></style>
