document.addEventListener("DOMContentLoaded", () => {
    const todoInput = document.getElementById("todo-input");
    const addTodoButton = document.getElementById("add-todo");
    const todoList = document.getElementById("todo-list");
    const themeToggle = document.getElementById("theme-toggle");

    // Apply saved theme on load
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️";
    }

    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark");
        themeToggle.textContent = isDark ? "☀️" : "🌙";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });

    function tryAddTodo() {
        const todoText = todoInput.value.trim();
        if (todoText !== "") {
            addTodoItem(todoText);
            todoInput.value = "";
        }
    }

    addTodoButton.addEventListener("click", tryAddTodo);

    todoInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.isComposing) {
            tryAddTodo();
        }
    });

    todoList.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            const listItem = e.target.parentElement;
            listItem.classList.add("removing");
            const fallback = setTimeout(() => todoList.contains(listItem) && todoList.removeChild(listItem), 400);
            listItem.addEventListener("animationend", () => {
                clearTimeout(fallback);
                todoList.contains(listItem) && todoList.removeChild(listItem);
            }, { once: true });
        } else if (e.target.tagName === "SPAN") {
            const listItem = e.target.parentElement;
            listItem.classList.toggle("completed");
        }
    });

    function addTodoItem(text) {
        const listItem = document.createElement("li");
        listItem.className = "todo-item";

        const span = document.createElement("span");
        span.textContent = text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        listItem.appendChild(span);
        listItem.appendChild(deleteButton);
        todoList.appendChild(listItem);
    }
});