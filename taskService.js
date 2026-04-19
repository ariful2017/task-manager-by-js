const { loadTasks, saveTasks } = require('./fileHandler');
const { isValidDate, isValidPriority } = require('./utils');

let tasks = loadTasks();

// Generate unique ID
function generateId() {
    return tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
}

// Add Task
function addTask(title, description, priority, dueDate) {
    if (!title.trim()) {
        console.log("Error: Title cannot be empty.");
        return;
    }

    if (!isValidPriority(priority)) {
        console.log("Error: Invalid priority.");
        return;
    }

    if (!isValidDate(dueDate)) {
        console.log("Error: Invalid date format.");
        return;
    }

    // Check duplicate
    const duplicate = tasks.find(
        t => t.title.toLowerCase() === title.toLowerCase() &&
             t.dueDate === dueDate
    );

    if (duplicate) {
        console.log("Error: Duplicate task exists.");
        return;
    }

    const newTask = {
        id: generateId(),
        title,
        description,
        priority: priority.toLowerCase(),
        dueDate,
        status: "Pending"
    };

    tasks.push(newTask);
    saveTasks(tasks);
    console.log("Task added successfully!");
}

// View Tasks (sorted by priority)
function getAllTasks() {
    const order = { high: 1, medium: 2, low: 3 };
    return tasks.sort((a, b) => order[a.priority] - order[b.priority]);
}

// Delete Task
function deleteTask(id) {
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        console.log("Task not found.");
        return;
    }

    tasks.splice(index, 1);
    saveTasks(tasks);
    console.log("Task deleted successfully!");
}

// Update Status
function updateStatus(id, status) {
    const task = tasks.find(t => t.id === id);

    if (!task) {
        console.log("Task not found.");
        return;
    }

    const validStatus = ["Pending", "In Progress", "Completed"];

    if (!validStatus.includes(status)) {
        console.log("Invalid status.");
        return;
    }

    task.status = status;
    saveTasks(tasks);
    console.log("Status updated!");
}

// Search Task
function searchTasks(query) {
    query = query.toLowerCase();

    return tasks.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.priority.toLowerCase() === query ||
        t.status.toLowerCase() === query
    );
}

module.exports = {
    addTask,
    getAllTasks,
    deleteTask,
    updateStatus,
    searchTasks
};