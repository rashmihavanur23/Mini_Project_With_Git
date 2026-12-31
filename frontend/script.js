const API = "/tasks";

span.textContent = (task.completed ? "✅ " : "") + task.title;
remove.textContent = "Remove";

async function loadTasks() {
    const response = await fetch(API);
    const tasks = await response.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.title;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        const done = document.createElement("button");
        done.textContent = "✓";
        done.onclick = () => completeTask(task.id);

        const remove = document.createElement("button");
        remove.textContent = "X";
        remove.onclick = () => deleteTask(task.id);

        li.append(span, done, remove);
        list.appendChild(li);
    });
}

async function addTask() {
    const input = document.getElementById("taskInput");

    if (!input.value.trim()) {
        alert("Please enter a task!");
        return;
    }

    await fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title: input.value})
    });

    input.value = "";
    loadTasks();
}

async function completeTask(id) {
    await fetch(`${API}/${id}`, {method: "PUT"});
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API}/${id}`, {method: "DELETE"});
    loadTasks();
}

loadTasks();

loadTasks();


document.getElementById("taskInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
