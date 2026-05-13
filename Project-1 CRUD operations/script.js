let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editIndex = -1;

displayTasks();

function addTask() {

  const taskInput =
    document.getElementById("taskInput");

  const startTimeInput =
    document.getElementById("startTime");

  const endTimeInput =
    document.getElementById("endTime");

  const taskValue =
    taskInput.value.trim();

  const startTime =
    startTimeInput.value;

  const endTime =
    endTimeInput.value;

  if (taskValue === "") {
    alert("Please enter a task");
    return;
  }

  if (startTime === "" || endTime === "") {
    alert("Please select start and end time");
    return;
  }

  const taskData = {
    task: taskValue,
    start: startTime,
    end: endTime
  };

  // ADD TASK
  if (editIndex === -1) {

    tasks.push(taskData);

  }

  // UPDATE TASK
  else {

    tasks[editIndex] = taskData;

    editIndex = -1;

  }

  // SAVE TO LOCAL STORAGE
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

  // DISPLAY TASKS
  displayTasks();

  // CLEAR INPUTS
  taskInput.value = "";
  startTimeInput.value = "";
  endTimeInput.value = "";
}

function displayTasks() {

  const taskList =
    document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {

    const li =
      document.createElement("li");

    li.classList.add("task-item");

    li.innerHTML = `

      <div class="task-details">

        <h3 class="task-name">
          ${task.task}
        </h3>

        <p class="task-time">
          Start: ${task.start}⏱️
          |
          End: ${task.end}⏱️
        </p>

      </div>

      <div class="btn-group">

        <button
          class="edit-btn"
          onclick="editTask(${index})">
          Edit
        </button>

        <button
          class="delete-btn"
          onclick="deleteTask(${index})">
          Delete
        </button>

        
      </div>

    `;

    taskList.appendChild(li);

  });

}

function editTask(index) {

  document.getElementById("taskInput").value =
    tasks[index].task;

  document.getElementById("startTime").value =
    tasks[index].start;

  document.getElementById("endTime").value =
    tasks[index].end;

  editIndex = index;
}

function deleteTask(index) {

  tasks.splice(index, 1);

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

  displayTasks();
}

// HIDE TASKS
function hideTasks() {

  document.getElementById("taskList")
    .style.display = "none";
}

// SHOW TASKS
function showTasks() {

  document.getElementById("taskList")
    .style.display = "block";
}