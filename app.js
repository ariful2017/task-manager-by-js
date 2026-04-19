const readline = require('readline');
const {
    addTask,
    getAllTasks,
    deleteTask,
    updateStatus,
    searchTasks
} = require('./taskService');

const { printTasks } = require('./utils');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function menu() {
    console.log(`
===== TASK MANAGER =====
1. Add Task
2. View Tasks
3. Delete Task
4. Update Status
5. Search Task
6. Exit
`);
}

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
    while (true) {
        menu();
        const choice = await ask("Choose option: ");

        switch (choice) {
            case '1':
                const title = await ask("Title: ");
                const desc = await ask("Description: ");
                const priority = await ask("Priority (Low/Medium/High): ");
                const due = await ask("Due Date (YYYY-MM-DD): ");
                addTask(title, desc, priority, due);
                break;

            case '2':
                printTasks(getAllTasks());
                break;

            case '3':
                const delId = parseInt(await ask("Enter Task ID: "));
                const confirm = await ask("Are you sure? (yes/no): ");
                if (confirm.toLowerCase() === 'yes') {
                    deleteTask(delId);
                }
                break;

            case '4':
                const upId = parseInt(await ask("Enter Task ID: "));
                const status = await ask("Status (Pending/In Progress/Completed): ");
                updateStatus(upId, status);
                break;

            case '5':
                const query = await ask("Search: ");
                const results = searchTasks(query);
                printTasks(results);
                break;

            case '6':
                rl.close();
                return;

            default:
                console.log("Invalid choice.");
        }
    }
}

main();