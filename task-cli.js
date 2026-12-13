const fs = require("fs");
if (!fs.existsSync('task.json')) {
    fs.writeFileSync('task.json', JSON.stringify([]));
}

let tasks = JSON.parse(fs.readFileSync('task.json', 'utf-8'));
console.log(tasks);

// add a new task


//const addTask =process.argv[3];
if (!addTask) {
    console.log("Please provide a task description.");
} else {
    
        const maxId = Math.max(0, ...tasks.map(task => task.id));
        const nextId = maxId + 1;
    
    let newTask = {
        
        "id": nextId,
        "description": addTask,
        "status": "todo",
        "createdAt": new Date().toISOString(),
        "updatedAt": new Date().toISOString()
    };
    tasks.push(newTask);
    fs.writeFileSync('task.json', JSON.stringify(tasks, null, 2));
}

const listTasks = process.argv[3];
if (tasks.length === 0) {
    console.log("No tasks found.");
} else {
    
    tasks.forEach(task => {
        console.log(`${task.description} ${task.status}`);
    })};