//Variable And Array
const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskElements = [];
let previousName = "";
let filterTasks = tasks;
let taskFilter = "all";
//DOM Elements
const taskList = document.querySelector(".task-list");
const taskCount = document.querySelector(".total-count");
const typeNameTask = document.querySelector(".task-input");
const selectPriorityTask = document.querySelector(".list-task-priority");
const addBtn = document.querySelector(".add-task-btn");
const filterBtns = document.querySelector(".task-filters");
const allFilter = document.querySelector(".allT");
const activeFilter = document.querySelector(".activeT");
const completedFilter = document.querySelector(".completedT");
const allCount = document.querySelector(".all-count");
const activeCount = document.querySelector(".active-count");
const completedCount = document.querySelector(".completed-count");
const empty = document.querySelector(".empty-message");
const notFoundTask = document.querySelector(".notfound-message");
//Functions
function addTask() {
  const taskName = typeNameTask.value.trim();
  const taskPriority = selectPriorityTask.value;
  if (taskName) {
    tasks.push({
      name: taskName,
      priority: taskPriority,
      completed: false,
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    typeNameTask.value = "";
  }
  taskCount.textContent=tasks.length
  allCount.textContent = tasks.length;
activeCount.textContent = tasks.filter((item) => item.completed === false).length;
completedCount.textContent = tasks.filter((item) => item.completed === true).length;
  taskElements.length = 0;
  filterTasks.forEach((item) => {
    const task = document.createElement("div");
    const checkbox = document.createElement("input");
    const name = document.createElement("span");
    const priority = document.createElement("span");
    const editBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    const editIcon = document.createElement("img");
    const deleteIcon = document.createElement("img");
    task.className = "task";
    checkbox.className = "task-checkbox";
    name.className = "task-name";
    priority.className = "task-priority";
    editBtn.className = "edit-btn";
    deleteBtn.className = "delete-btn";
    checkbox.type = "checkbox";
    editBtn.type = "button";
    deleteBtn.type = "button";
    checkbox.checked = item.completed;
    name.textContent = item.name;
    priority.textContent = item.priority;
    editIcon.src = "./assets/icons/edit.svg";
    editIcon.alt = "Edit";
    deleteIcon.src = "./assets/icons/recycle.svg";
    deleteIcon.alt = "Delete";
    editBtn.append(editIcon);
    deleteBtn.append(deleteIcon);
    task.append(checkbox, name, priority, editBtn, deleteBtn);
    taskElements.push(task);
  });
  taskList.innerHTML = "";
  taskList.append(...taskElements);
  if (filterTasks.length === 0 && tasks.length === 0) {
  empty.style.display = "block";
  notFoundTask.style.display = "none";
} else if (filterTasks.length === 0) {
  empty.style.display = "none";
  notFoundTask.style.display = "block";
} else {
  empty.style.display = "none";
  notFoundTask.style.display = "none";
}
}
addBtn.addEventListener("click", addTask);
addTask();
function deleteTask(event) {
  const deleteBtn = event.target.closest(".delete-btn");
  if (!deleteBtn) return;
  const task = deleteBtn.closest(".task");
  const taskName = task.querySelector(".task-name").textContent;
  const taskIndex = tasks.findIndex((item) => item.name === taskName);
  tasks.splice(taskIndex, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  filterTaskList();
  addTask();
}
taskList.addEventListener("click", deleteTask);
function editTask(event) {
  const editBtn = event.target.closest(".edit-btn");
  const saveBtn = event.target.closest(".save-btn");
  if (editBtn) {
    const task = editBtn.closest(".task");
    const taskName = task.querySelector(".task-name");
    const priority = task.querySelector(".task-priority");
    const input = document.createElement("input");
    const select = document.createElement("select");
    const cancelBtn = document.createElement("button");
    const save = document.createElement("button");
    previousName = taskName.textContent;
    input.className = "edit-input";
    input.value = previousName;
    select.className = "edit-priority";
    ["High", "Medium", "Low"].forEach((item) => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
      select.append(option);
      select.value = priority.textContent;
      cancelBtn.className = "cancel-btn";
      save.className = "save-btn";
      cancelBtn.textContent = "Cancel";
      save.textContent = "Save";
      editBtn.style.display = "none";
      priority.replaceWith(select);
      taskName.replaceWith(input);
      editBtn.after(cancelBtn, save);
    });
  }
  if (saveBtn) {
    const task = saveBtn.closest(".task");
    const input = task.querySelector(".edit-input");
    const select = task.querySelector(".edit-priority");
    const newName = input.value.trim();
    const newPriority = select.value;
    const taskIndex = tasks.findIndex((item) => item.name === previousName);
    if (newName) tasks[taskIndex].name = newName;
    tasks[taskIndex].priority = newPriority;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    filterTaskList();
    addTask();
  }
}
function cancelEdit(event) {
  const cancelBtn = event.target.closest(".cancel-btn");
  if (!cancelBtn) return;
  addTask();
}
taskList.addEventListener("click", editTask);
taskList.addEventListener("click", cancelEdit);
function completeTask(event) {
  const checkbox = event.target.closest(".task-checkbox");
  if (!checkbox) return;
  const task = checkbox.closest(".task");
  const taskName = task.querySelector(".task-name").textContent;
  const taskIndex = tasks.findIndex((item) => item.name === taskName);
  tasks[taskIndex].completed = checkbox.checked;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  filterTaskList();
  addTask();
}
taskList.addEventListener("change", completeTask);

function filterTaskList() {
  if (taskFilter === "all") {
    filterTasks = tasks;
  } else if (taskFilter === "active") {
    filterTasks = tasks.filter((item) => item.completed === false);
  } else if (taskFilter === "completed") {
    filterTasks = tasks.filter((item) => item.completed === true);
  }
}
filterBtns.addEventListener("click", (event) => {
  const clickedButton = event.target.closest(".filter");
  if (!clickedButton) return;
  allFilter.classList.remove("active");
  activeFilter.classList.remove("active");
  completedFilter.classList.remove("active");
  clickedButton.classList.add("active");
  if (clickedButton === allFilter) taskFilter = "all";
  if (clickedButton === activeFilter) taskFilter = "active";
  if (clickedButton === completedFilter) taskFilter = "completed";
  filterTaskList();
  addTask();
});