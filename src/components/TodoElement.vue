<template>
  <div class="todo-wrapper flex align-center gap-2 justify-center">
    <div class="flex align-center gap-1.5">
      <input
        type="checkbox"
        :name="`todo-${props.id}`"
        :id="`todo-${props.id}`"
        :checked="props.isChecked"
        @change="todoStore.updateTodoState(props.id)"
      />
      <div class="flex gap-1 align-center">
        <span>{{ props.todoText }}</span>
        <img
          :src="`/src/assets/icons/${props.todoType}.svg`"
          :alt="`${props.todoType.charAt(0).toUpperCase() + props.todoType.slice(1)} icon`"
        />
      </div>
    </div>
    <svg
      class="delete"
      xmlns="http://www.w3.org/2000/svg"
      height="24px"
      viewBox="0 -960 960 960"
      width="24px"
      fill="#e3e3e3"
      @click="deleteTodo(props.id)"
    >
      <path
        d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
      />
    </svg>
  </div>
</template>

<script setup>
import { useTodoStore } from "@/stores/todoStore";

const todoStore = useTodoStore();

const props = defineProps({
  id: String,
  todoText: String,
  todoType: String,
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

<style scoped>
.delete {
  cursor: pointer;
  transition: fill 0.35s;

  &:hover {
    fill: rgb(191, 9, 9);
  }
}

input[type="checkbox"] {
  cursor: pointer;
}
</style>
