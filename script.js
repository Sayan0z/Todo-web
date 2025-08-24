document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("todoInput");
  const addBtn = document.getElementById("addBtn");
  const showBtn = document.getElementById("showBtn");
  const deleteBtn = document.getElementById("deleteBtn");
  const quitBtn = document.getElementById("quitBtn");

  // keep all tasks in one single string
  let taskLog = "";

  // Add task
  addBtn.addEventListener("click", () => {
    const task = input.value.trim();
    if (task === "") {
      console.log("⚠️ Cannot add empty task.");
      return;
    }
    taskLog += `\n- ${task}`;
    console.log(`✅ Task added: ${task}`);
    input.value = "";
  });

  // Show all tasks
  showBtn.addEventListener("click", () => {
    if (taskLog === "") {
      console.log("📋 No tasks added yet.");
    } else {
      console.log("📋 Your To-Do List:" + taskLog);
    }
  });

  // Delete last task (remove from string)
  deleteBtn.addEventListener("click", () => {
    if (taskLog === "") {
      console.log("⚠️ No tasks to delete.");
      return;
    }
    let tasks = taskLog.trim().split("\n");
    const removed = tasks.pop();
    taskLog = tasks.join("\n");
    console.log(`🗑️ Deleted task:${removed.replace("-", "")}`);
  });

  // Quit app
  quitBtn.addEventListener("click", () => {
    console.log("🚪 Quitted successfully.");
  });
});
