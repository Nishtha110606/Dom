const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("category");
const taskContainer = document.getElementById("taskContainer");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let taskId = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

renderTasks();
updateCounters();

taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const taskText = taskInput.value.trim();
    const category = categoryInput.value;

    if (!taskText) return;

    const task = {
        id: taskId++,
        title: taskText,
        category,
        status: "pending"
    };

    tasks.push(task);

    saveTasks();
    renderTasks();
    updateCounters();

    taskForm.reset();
});

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filteredTasks = tasks) {

    taskContainer.innerHTML = "";

    filteredTasks.forEach(task => {

        const card = document.createElement("div");

        card.className = "task-card";

        if (task.status === "completed") {
            card.classList.add("completed");
        }

        card.setAttribute("data-id", task.id);
        card.setAttribute("data-status", task.status);
        card.setAttribute("data-category", task.category);

        card.innerHTML = `
            <div class="task-title">${task.title}</div>

            <div class="task-category">
                ${task.category}
            </div>

            <div class="task-actions">
                <button class="edit">✏️ Edit</button>
                <button class="complete">✅ Complete</button>
                <button class="delete">🗑 Delete</button>
            </div>
        `;

        taskContainer.append(card);
    });
}

taskContainer.addEventListener("click", (e) => {

    const card = e.target.closest(".task-card");

    if (!card) return;

    const id = Number(card.dataset.id);

    if (e.target.classList.contains("delete")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks();
        updateCounters();
    }

    if (e.target.classList.contains("complete")) {

        const task = tasks.find(t => t.id === id);

        task.status =
            task.status === "pending"
            ? "completed"
            : "pending";

        saveTasks();
        renderTasks();
        updateCounters();
    }

    if (e.target.classList.contains("edit")) {

        const task = tasks.find(t => t.id === id);

        const newTitle = prompt(
            "Edit Task",
            task.title
        );

        if (newTitle && newTitle.trim() !== "") {

            task.title = newTitle.trim();

            saveTasks();
            renderTasks();
        }
    }
});

const searchInput =
document.getElementById("searchTask");

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const value =
        searchInput.value.toLowerCase();

        const filtered = tasks.filter(task =>
            task.title.toLowerCase()
            .includes(value)
        );

        renderTasks(filtered);
    });
}

function updateCounters() {

    const total =
    document.getElementById("totalTasks");

    const completed =
    document.getElementById("completedTasks");

    const pending =
    document.getElementById("pendingTasks");

    if(total)
        total.textContent = tasks.length;

    const completedCount =
    tasks.filter(
        task => task.status === "completed"
    ).length;

    if(completed)
        completed.textContent = completedCount;

    if(pending)
        pending.textContent =
        tasks.length - completedCount;
}

themeToggle.addEventListener("click", () => {

    const html =
    document.documentElement;

    const currentTheme =
    html.dataset.theme;

    const newTheme =
    currentTheme === "dark"
    ? "light"
    : "dark";

    html.dataset.theme = newTheme;

    localStorage.setItem(
        "theme",
        newTheme
    );
});

const savedTheme =
localStorage.getItem("theme");

if(savedTheme){
    document.documentElement.dataset.theme =
    savedTheme;
}

document
.getElementById("showDifference")
?.addEventListener("click", () => {

    const output =
    document.getElementById(
        "differenceOutput"
    );

    output.innerHTML = `
    <strong>Property:</strong>
    ${taskInput.value}
    <br>

    <strong>Attribute:</strong>
    ${taskInput.getAttribute("value")}
    <br><br>

    Property reflects current value.
    Attribute reflects original HTML value.
    `;
});

const grandparent =
document.getElementById("grandparent");

const parent =
document.getElementById("parent");

const child =
document.getElementById("childBtn");

if(grandparent){

    grandparent.addEventListener(
        "click",
        () => console.log("Grandparent")
    );

    parent.addEventListener(
        "click",
        () => console.log("Parent")
    );

    child.addEventListener(
        "click",
        () => console.log("Child")
    );

    grandparent.addEventListener(
        "click",
        () => console.log("Capture Grandparent"),
        true
    );

    parent.addEventListener(
        "click",
        () => console.log("Capture Parent"),
        true
    );

    child.addEventListener(
        "click",
        () => console.log("Capture Child"),
        true
    );
}