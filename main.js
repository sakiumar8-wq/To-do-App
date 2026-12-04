// TODO-APP

let saved = JSON.parse(localStorage.getItem("Todos"));
let TodoArray = saved || [];

let currentFilter = localStorage.getItem("CurrentFilter") || "all";

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoContainer =
  document.getElementById("todo-conatainer") ||
  document.querySelector(".todo-conatainer");
const itemsLeft = document.querySelector(".items-left");
const clearCompleted = document.getElementById("clear-completed");
const categoriesBtns = document.querySelectorAll(".btn");

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

function filterTodos(type) {
  currentFilter = type;
  localStorage.setItem("CurrentFilter", type);

  categoriesBtns.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.id === "All-btn" && type === "all") btn.classList.add("active");
    if (btn.id === "Active-btn" && type === "active")
      btn.classList.add("active");
    if (btn.id === "Completed-btn" && type === "completed")
      btn.classList.add("active");
  });

  if (type === "all") {
    renderTodo(TodoArray);
  } else if (type === "active") {
    const activeTodos = TodoArray.filter((todo) => !todo.completed);
    renderTodo(activeTodos);
  } else if (type === "completed") {
    const completedTodos = TodoArray.filter((todo) => todo.completed);
    renderTodo(completedTodos);
  }
}

function updateItemCount() {
  const unsavedTodos = TodoArray.filter((todo) => !todo.completed);
  if (itemsLeft) {
    itemsLeft.textContent = `${unsavedTodos.length} item${unsavedTodos.length !== 1 && unsavedTodos.length !== 0 ? "s" : ""} left`;
  }
}

function renderTodo(todosToRender) {
  if (!todoContainer) return;
  todoContainer.innerHTML = "";

  todosToRender.forEach((todo) => {
    const itemContainer = document.createElement("div");
    itemContainer.classList.add("con");
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = todo.completed;

    const listItem = document.createElement("li");
    listItem.classList.add("item");

    const par = document.createElement("p");
    par.textContent = todo.text;

    if (todo.completed) {
      checkBox.style.backgroundColor = "#7C3AED";
      par.style.textDecoration = "line-through";
      par.style.color = "#6B7280";
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    checkBox.addEventListener("change", () => {
      todo.completed = checkBox.checked;
      localStorage.setItem("Todos", JSON.stringify(TodoArray));
      updateItemCount();

      filterTodos(currentFilter);
    });

    deleteBtn.addEventListener("click", () => {
      TodoArray = TodoArray.filter((item) => item.id !== todo.id);
      localStorage.setItem("Todos", JSON.stringify(TodoArray));
      updateItemCount();

      filterTodos(currentFilter);
    });

    itemContainer.appendChild(checkBox);
    listItem.appendChild(par);
    itemContainer.appendChild(listItem);
    itemContainer.appendChild(deleteBtn);
    todoContainer.appendChild(itemContainer);
  });
}

addBtn.addEventListener("click", () => {
  if (todoInput.value.trim() === "") return;
  TodoArray.push({
    text: todoInput.value,
    completed: false,
    id: Date.now(),
  });
  localStorage.setItem("Todos", JSON.stringify(TodoArray));
  updateItemCount();

  filterTodos(currentFilter);
  todoInput.value = "";
});

categoriesBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const id = e.currentTarget.id;
    if (id === "All-btn") filterTodos("all");
    if (id === "Active-btn") filterTodos("active");
    if (id === "Completed-btn") filterTodos("completed");
  });
});

if (clearCompleted) {
  clearCompleted.addEventListener("click", () => {
    confirm("Do You want to Clear All of Your completed Todos!");
    TodoArray = TodoArray.filter((todo) => !todo.completed);
    localStorage.setItem("Todos", JSON.stringify(TodoArray));
    updateItemCount();
    filterTodos(currentFilter);
  });
}

filterTodos(currentFilter);
updateItemCount();
