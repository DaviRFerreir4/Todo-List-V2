import { defineStore } from "pinia";
import { reactive, ref } from "vue";

export const useTodoStore = defineStore("todoStore", () => {
  const todoList = reactive([]);
  const view = ref("all");

  async function getData() {
    const response = await fetch("http://localhost:3000/todos");
    const data = await response.json();
    return data;
  }

  async function getSpecificData(id = "") {
    const response = await fetch(`http://localhost:3000/todos/${id}`);
    const data = await response.json();
    return data;
  }

  function setData(newTodo) {
    fetch("http://localhost:3000/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTodo),
    })
      .then(() => {
        // alert("Registro adicionado com sucesso");
      })
      .catch((error) => {
        alert("Não foi possível incluir o registro.\nPor favor, tente novamente mais tarde.");
        console.log(error);
      });
  }

  async function deleteData(id = "", confirmation = false) {
    if (id === "") {
      return alert(
        "Não foi pssível identificar o todo a ser deletado.\nPor favor, tente novamente mais tarde."
      );
    }
    if (confirmation) {
      return fetch(`http://localhost:3000/todos/${id}`, {
        method: "DELETE",
      })
        .then(() => {
          return true;
        })
        .catch((error) => {
          alert("Não foi possível deletar o registro.\nPor favor, tente novamente mais tarde.");
          console.log(error);
          return false;
        });
    } else {
      return false;
    }
  }

  async function updateTodoState(id = "") {
    if (id === "") {
      return alert(
        "Não foi pssível identificar o todo a ser atualizado.\nPor favor, tente novamente mais tarde"
      );
    }
    const todo = await getSpecificData(id);
    fetch(`http://localhost:3000/todos/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isChecked: !todo.isChecked }),
    })
      .then(() => {
        // alert("Elemento atualizado com sucesso");
        const todoIndex = todoList.findIndex((todo) => todo.id === id);
        todoList[todoIndex].isChecked = !todoList[todoIndex].isChecked;
      })
      .catch((error) => {
        alert("Não foi possível incluir o registro.\nPor favor, tente novamente mais tarde.");
        console.log(error);
      });
  }

  return { todoList, view, setData, getData, deleteData, updateTodoState };
});
