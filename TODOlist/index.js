const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${todo.text}</span>
      <button class="delete">X</button>
    `;

    li.querySelector(".delete").addEventListener("click", () => {
      deleteTodo(index);
    });

    list.appendChild(li);
  });

  localStorage.setItem("todos", JSON.stringify(todos));
}


addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text });
  input.value = "";
  renderTodos();
});


function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}


renderTodos();

input.addEventListener(`keydown`, (event) => {
  if (event.key === `Enter`) {
    addBtn.click();
  }
})