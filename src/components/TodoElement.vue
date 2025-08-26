<template>
  <div class="todo-wrapper flex align-center gap-1">
    <input
      type="checkbox"
      :name="`todo-${props.id}`"
      :id="`todo-${props.id}`"
      :checked="props.isChecked"
      @change="todoStore.updateTodoState(props.id)"
    />
    <li>{{ props.todoText }}</li>
    <img src="../assets/icons/close.svg" alt="" @click="deleteTodo(props.id)" />
  </div>
</template>

<script setup>
import { useTodoStore } from "@/stores/todoStore";

const todoStore = useTodoStore();

const props = defineProps({
  id: String,
  todoText: String,
  isChecked: Boolean,
});

async function deleteTodo(id) {
  const res = await todoStore.deleteData(
    id,
    window.confirm("Deseja realmente deletar esse elemento?"),
    true
  );
  if (res) {
    alert("Elemento removido com sucesso");
    const todoIndex = todoStore.todoList.findIndex((todo) => todo.id === id);
    todoStore.todoList.splice(todoIndex, 1);
  }
}
</script>
