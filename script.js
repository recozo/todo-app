document.addEventListener("DOMContentLoaded", () => {
    const todoInput = document.getElementById("todo-input");
    const addTodoButton = document.getElementById("add-todo");
    const todoList = document.getElementById("todo-list");

    addTodoButton.addEventListener("click", () => {
        const todoText = todoInput.value.trim();
        if (todoText !== "") {
            addTodoItem(todoText);
            todoInput.value = "";
        }
    });

    todoList.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            const listItem = e.target.parentElement;
            todoList.removeChild(listItem);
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