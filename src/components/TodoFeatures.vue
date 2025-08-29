<template>
  <div class="features">
    <h2>Features</h2>
    <div class="flex">
      <span>Itens left: {{ getFullfiledTasks }}</span>
      <div class="flex align-center">
        <span @click="todoStore.view = 'all'" :class="todoStore.view === 'all' ? 'active' : ''"
          >All</span
        >
        <span
          @click="todoStore.view = 'completed'"
          :class="todoStore.view === 'completed' ? 'active' : ''"
          >Completed</span
        >
        <span
          @click="todoStore.view = 'active'"
          :class="todoStore.view === 'active' ? 'active' : ''"
          >Active</span
        >
      </div>
      <span @click="clearCompleted">Clear completed</span>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from "@/stores/authStore";
import { useTodoStore } from "@/stores/todoStore";
import { computed } from "vue";

const todoStore = useTodoStore();
const authStore = useAuthStore();
const props = defineProps({
  todoType: String,
});

const getFullfiledTasks = computed(() => {
  return todoStore.todoList.filter(
    (todo) =>
      !todo.isChecked &&
      todo.todoUserId === authStore.user.id &&
      (props.todoType === "all" ? true : todo.todoType === props.todoType)
  ).length;
});

async function clearCompleted() {
  const deletedTodos = [];
  if (
    todoStore.todoList.filter(
      (todo) =>
        todo.isChecked &&
        todo.todoUserId === authStore.user.id &&
        (props.todoType === "all" ? true : todo.todoType === props.todoType)
    ).length === 0
  ) {
    return alert("Não existem todos completados para serem deletados");
  }
  const confirmation = window.confirm("Deseja realmente deletar os todos finalizados?");
  if (!confirmation) {
    return alert("Operação cancelada");
  }
  todoStore.todoList.forEach((todo, index) => {
    if (
      todo.isChecked &&
      todo.todoUserId === authStore.user.id &&
      (props.todoType === "all" ? true : todo.todoType === props.todoType)
    ) {
      const operationRes = todoStore.deleteData(todo.id, true);
      if (operationRes) {
        deletedTodos.push(index);
      }
    }
  });
  deletedTodos.reverse().forEach((index) => {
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
      transition: color 0.35s, font-size 0.35s;

      &:hover {
        color: var(--link);
      }

      &.active {
        font-weight: bold;
        font-size: 1.125rem;
      }
    }
  }
}
</style>
