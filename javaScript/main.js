document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");
  const allBtn = document.getElementById("allBtn");
  const activeBtn = document.getElementById("activeBtn");
  const completedBtn = document.getElementById("completedBtn");
  const searchInput = document.getElementById("searchInput");
  const clearCompletedBtn = document.getElementById("clearCompletedBtn");
  const totalCount = document.getElementById("totalCount");
  const activeCount = document.getElementById("activeCount");
  const completedCount = document.getElementById("completedCount");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let filter = "all";

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function addTask() {
    let text = taskInput.value.trim();
    if (!text) return;

    let newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    tasks.push(newTask);
    saveTasks();
    taskInput.value = "";
    renderTasks();
    updateStats();
  }

  function toggleTask(e) {
    let id = +e.target.closest(".task-item").dataset.id;
    let task = tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
      updateStats();
    }
  }

  function deleteTask(e) {
    let id = +e.target.closest(".task-item").dataset.id;
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    renderTasks();
    updateStats();
  }

  function setFilter(type) {
    filter = type;
    allBtn.classList.toggle("active", type === "all");
    activeBtn.classList.toggle("active", type === "active");
    completedBtn.classList.toggle("active", type === "completed");
    renderTasks();
  }

  function clearCompleted() {
    tasks = tasks.filter((t) => !t.completed);
    saveTasks();
    renderTasks();
    updateStats();
  }

  function renderTasks() {
    let term = searchInput.value.toLowerCase();
    let shown = tasks;

    if (filter === "active") shown = shown.filter((t) => !t.completed);
    if (filter === "completed") shown = shown.filter((t) => t.completed);
    if (term) shown = shown.filter((t) => t.text.toLowerCase().includes(term));

    taskList.innerHTML = "";
    shown.forEach((t) => {
      let li = document.createElement("li");
      li.className = `task-item ${t.completed ? "completed" : ""}`;
      li.dataset.id = t.id;
      li.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${
          t.completed ? "checked" : ""
        }>
        <span class="task-text">${t.text}</span>
        <button class="delete-btn"><i class="fas fa-trash"></i></button>
      `;
      taskList.appendChild(li);
    });

    document
      .querySelectorAll(".task-checkbox")
      .forEach((c) => c.addEventListener("change", toggleTask));
    document
      .querySelectorAll(".delete-btn")
      .forEach((b) => b.addEventListener("click", deleteTask));
  }

  function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter((t) => t.completed).length;
    let active = total - completed;

    totalCount.textContent = `${total} |`;
    activeCount.textContent = `${active} |`;
    completedCount.textContent = completed;
  }

  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });
  allBtn.addEventListener("click", () => setFilter("all"));
  activeBtn.addEventListener("click", () => setFilter("active"));
  completedBtn.addEventListener("click", () => setFilter("completed"));
  searchInput.addEventListener("input", renderTasks);
  clearCompletedBtn.addEventListener("click", clearCompleted);

  renderTasks();
  updateStats();
});
