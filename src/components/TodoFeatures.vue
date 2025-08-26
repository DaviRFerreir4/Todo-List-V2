<template>
  <div class="features">
    <h2>Features</h2>
    <div class="flex">
      <span>Itens left: {{ getFullfiledTasks }}</span>
      <div class="flex">
        <span @click="todoStore.view = 'all'">All</span>
        <span @click="todoStore.view = 'completed'">Completed</span>
        <span @click="todoStore.view = 'active'">Active</span>
      </div>
      <span @click="clearCompleted">Clear completed</span>
    </div>
  </div>
</template>

<script setup>
import { useTodoStore } from "@/stores/todoStore";
import { computed } from "vue";

const todoStore = useTodoStore();

const getFullfiledTasks = computed(() => {
  return todoStore.todoList.filter((todo) => !todo.isChecked).length;
});

async function clearCompleted() {
  const deletedTodos = [];
  if (todoStore.todoList.filter((todo) => todo.isChecked).length === 0) {
    return alert("Não existem todos completados para serem deletados");
  }
  const confirmation = window.confirm("Deseja realmente deletar os todos finalizados?");
  if (!confirmation) {
    return alert("Operação cancelada");
  }
  todoStore.todoList.forEach((todo, index) => {
    if (todo.isChecked) {
      console.log(index);
      const operationRes = todoStore.deleteData(todo.id, true);
      if (operationRes) {
        console.log("index adicionado");
        deletedTodos.push(index);
      } else {
        console.log("index recusado");
      }
    }
  });
  deletedTodos.reverse().forEach((index) => {
    console.log(index);
    todoStore.todoList.splice(index, 1);
  });
  alert("Operação finalizada");
}
</script>

<style scoped>
.features {
  h2 {
    text-align: center;
    margin-bottom: 1rem;
  }

  & > div {
    gap: 2rem;

    & > div {
      gap: 1rem;
    }

    & > span:nth-child(3),
    & > div span {
      cursor: pointer;
      transition: color 0.35s;

      &:hover {
        color: var(--link);
      }
    }
  }
}
</style>
