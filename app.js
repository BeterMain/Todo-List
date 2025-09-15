const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

document.addEventListener("keypress", (event) => {
  if (event.code == "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    li.remove();
  });

  const timestamp = document.createElement("span");
  const now = new Date();
  timestamp.textContent = now.toLocaleTimeString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  timestamp.classList.add("timestamp");

  li.appendChild(timestamp);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
}
