const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add task when button clicked
addBtn.addEventListener("click", addTask);

// Add task when Enter key pressed
taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // 1. Create <li> element
    const li = document.createElement("li");
    li.textContent = taskText;

    // 2. Mark as done when clicked
    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    // 3. Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    
    // 4. Delete task when button clicked
    deleteBtn.addEventListener("click", function(e) {
        e.stopPropagation(); // prevents li click from firing
        taskList.removeChild(li);
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    
    // 5. Clear input
    taskInput.value = "";
}