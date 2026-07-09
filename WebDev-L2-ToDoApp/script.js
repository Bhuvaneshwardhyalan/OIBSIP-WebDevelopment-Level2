const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ------------------ SAVE ------------------

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ------------------ COUNTER ------------------

function updateCounter() {
    taskCount.textContent = `Total Tasks : ${tasks.length}`;
}

// ------------------ DISPLAY ------------------

function displayTasks(filter = "all") {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    const search = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(search)
    );

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Edit
        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";

        editBtn.onclick = () => {

            const newTask = prompt("Edit Task", task.text);

            if (newTask && newTask.trim() !== "") {
                task.text = newTask.trim();
                saveTasks();
                displayTasks(filter);
            }

        };

        // Complete
        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✔";

        completeBtn.onclick = () => {

            task.completed = !task.completed;

            saveTasks();

            displayTasks(filter);

        };

        // Delete
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";

        deleteBtn.onclick = () => {

            tasks = tasks.filter(t => t !== task);

            saveTasks();

            displayTasks(filter);

        };

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateCounter();

}

// ------------------ ADD ------------------

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({

        text: text,

        completed: false

    });

    taskInput.value = "";

    saveTasks();

    displayTasks();

}

addBtn.addEventListener("click", addTask);

// Enter Key
taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

// Search
searchInput.addEventListener("input", () => {

    displayTasks();

});

// Filter
allBtn.addEventListener("click", () => {

    displayTasks("all");

});

completedBtn.addEventListener("click", () => {

    displayTasks("completed");

});

pendingBtn.addEventListener("click", () => {

    displayTasks("pending");

});

// Initial Load
displayTasks();