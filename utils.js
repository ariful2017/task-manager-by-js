// Validate date YYYY-MM-DD
function isValidDate(date) {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    return regex.test(date) && !isNaN(Date.parse(date));
}

// Validate priority
function isValidPriority(priority) {
    const valid = ['low', 'medium', 'high'];
    return valid.includes(priority.toLowerCase());
}

// Format table
function printTasks(tasks) {
    if (tasks.length === 0) {
        console.log("No tasks found.");
        return;
    }

    console.log("\n=== TASK LIST ===\n");

    console.table(tasks.map((t, index) => ({
        No: index + 1,
        ID: t.id,
        Title: t.title,
        Priority: t.priority,
        Status: t.status,
        Due: t.dueDate
    })));
}

module.exports = {
    isValidDate,
    isValidPriority,
    printTasks
};