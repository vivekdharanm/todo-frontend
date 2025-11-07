const apiUrl = "http://localhost:8080/api/tasks";


// Load tasks on page load
window.onload = loadTasks;

async function loadTasks() {
    const res = await fetch(apiUrl);
    const tasks = await res.json();

    const tbody = document.querySelector("#taskTable tbody");
    tbody.innerHTML = "";

    tasks.forEach(task => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${task.id}</td>
            <td>${task.title}</td>
            <td>${task.description}</td>
            <td>${task.completed ? "Yes" : "No"}</td>
            <td>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function toggleCompleted(id, completed) {
    const task = await fetch(`${apiUrl}/${id}`).then(res => res.json());
    task.completed = completed;

    await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
    });

    loadTasks();
}


// Add new task
async function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    if (!title || !description) {
        alert("Please fill all fields!");
        return;
    }

    await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, completed: false })
    });

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    loadTasks();
}

// Edit task
async function editTask(id) {
    const newTitle = prompt("Enter new title:");
    const newDescription = prompt("Enter new description:");
    const completed = confirm("Is task completed?");

    if (!newTitle || !newDescription) {
        alert("All fields are required!");
        return;
    }

    await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, description: newDescription, completed })
    });

    loadTasks();
}

// Delete task
async function deleteTask(id) {
    if (confirm("Are you sure to delete this task?")) {
        await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
        loadTasks();
    }

async function toggleCompleted(id, completed) {
    const task = await fetch(`${apiUrl}/${id}`).then(res => res.json());
    task.completed = completed;

    await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
    });

    loadTasks();
}

}

