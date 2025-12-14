const todoinput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todolist = document.getElementById("todo-list");

// Load tasks from localStorage or start empty
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render existing tasks on page load
tasks.forEach(renderTask);

addTaskButton.addEventListener("click", () => {
    const taskText = todoinput.value.trim();
    if (taskText === "") return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    todoinput.value = "";
});

function renderTask(task) {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
        li.classList.add("completed");
    }

    // Toggle completed
    li.addEventListener("click", () => {
        task.completed = !task.completed;
        li.classList.toggle("completed");
        saveTasks();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
        li.remove();
    });

    li.appendChild(deleteBtn);
    todolist.appendChild(li);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
