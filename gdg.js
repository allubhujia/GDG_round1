const addButton = document.getElementById("add-event-button");
const resetButton = document.getElementById("reset-button");
const todoList = document.querySelector(".todo-list");
const inputField = document.querySelector(".square1");

let todos = [];

function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
        const div = document.createElement("div");
        div.classList.add("todo-item");
        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";
        div.style.padding = "10px";
        div.style.margin = "10px";
        div.style.backgroundColor = "#f5f5f5";
        div.style.borderRadius = "8px";
        div.style.fontFamily = "Literata, serif";

        const span = document.createElement("span");
        span.textContent = `${todo.text} — ${todo.date}`;
        span.style.flex = "1";
        span.style.marginRight = "10px";

        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.style.backgroundColor = "#a30d0d";
        btn.style.color = "white";
        btn.style.border = "none";
        btn.style.borderRadius = "5px";
        btn.style.padding = "5px 10px";
        btn.style.cursor = "pointer";
        btn.style.fontSize = "0.9rem";

        btn.addEventListener("click", () => {
            todos.splice(index, 1);
            renderTodos();
        });

        div.appendChild(span);
        div.appendChild(btn);
        todoList.appendChild(div);
    });
}

function addTodo(text) {
    const date = new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
    todos.push({ text, date });

    if (todos.length === 6) {
        alert("You reached 5 events. The list has been reset.");
        todos = [];
    }

    renderTodos();
}

addButton.addEventListener("click", () => {
    const text = inputField.value.trim();
    if (text) {
        addTodo(text);
        inputField.value = "";
    }
});

resetButton.addEventListener("click", () => {
    todos = [];
    renderTodos();
});

