const fs = require("fs");
if (!fs.existsSync('task.json')) {
    fs.writeFileSync('task.json', JSON.stringify([]));
}

let tasks = JSON.parse(fs.readFileSync('task.json', 'utf-8'));

// function to save tasks to file
function saveTasksToFile() {
    fs.writeFileSync('task.json', JSON.stringify(tasks, null, 2));
}



// add a new task


function addTask(description) {
    if (!description || description.trim() === "") {
        console.log("Please provide a task description.");
        return;
    }

    const maxId = Math.max(0, ...tasks.map(task => task.id));
    const nextId = maxId + 1;

    let newTask = {
        "id": nextId,
        "description": description.trim(),
        "status": "todo",
        "createdAt": new Date().toISOString(),
        "updatedAt": new Date().toISOString()
    };
    tasks.push(newTask);
    saveTasksToFile();
    console.log(`Task added successfully (ID: ${nextId})`);
    
}

  



    //delete task with id

    function deleteTaskById(id) {
     
        if(!Number.isInteger(Number(id)) || Number(id) <= 0) {
            console.log("Please provide a valid task ID.");
            return;
        }
        const taskId = Number(id);
        const taskIndex = tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            tasks.splice(taskIndex, 1);
            saveTasksToFile();
            console.log(`Task deleted successfully ${taskId}`);
        } else {
            console.log("Task not found.");
        }
    }
     

    // update description with id
        function updateTask(ID, newDescription) {
            
            if (!newDescription || newDescription.trim() === "" || !Number.isInteger(Number(ID)) || Number(ID) <= 0) {
                console.log("Please provide a valid task description and ID.");
                return;
            }
            const taskIndex = tasks.findIndex(task => task.id === Number(ID));
            if (taskIndex !== -1) {
                tasks[taskIndex].description = newDescription.trim();
                tasks[taskIndex].updatedAt = new Date().toISOString();
               // fs.writeFileSync('task.json', JSON.stringify(tasks, null, 2));
                saveTasksToFile();
                console.log("Task updated successfully.");
            } else {
                console.log("Task not found.");
            }
        }

        // update status in id
       function updateStatus(newStatus, ID) {

        if (!["todo", "in-progress", "done"].includes(newStatus) || !Number.isInteger(Number(ID)) || Number(ID) <= 0) {
            console.log("Invalid status or ID. Please use 'todo', 'in-progress', or 'done' for status and provide a valid task ID.");
            return;
        }
        
        const taskIndex = tasks.findIndex(task => task.id === Number(ID));

        if(taskIndex !== -1){
            tasks[taskIndex].status = newStatus;
            tasks[taskIndex].updatedAt = new Date().toISOString();
            //fs.writeFileSync('task.json', JSON.stringify(tasks, null, 2));
            saveTasksToFile();
            console.log("Task status updated successfully.");
        } else {
            console.log("Task not found.");
        }
    }
        
        // list all tasks
        function listTasks() {
        
            if(tasks.length === 0){
                console.log("No tasks found.");
                return;
            }
            tasks.forEach(task => {
                console.log(`${task.description} ${task.status} [${task.id}]`);
                })
            }
        

        // list tasks by status

        function listByStatus(status) {

            if (!["todo", "in-progress", "done"].includes(status)) {
                console.log("Invalid command. Please use 'todo', 'in-progress', or 'done'.");
                return;
            }
        
            const filteredTasks = tasks.filter(task => task.status === status);
            if(filteredTasks.length === 0){
                console.log(`No tasks found with status: ${status}`);
                return;
            }
            filteredTasks.forEach(task => {
                console.log(`${task.description} ${task.status} [${task.id}]`);
            });
        
        }

        // now make all the process args command based, so that we can use the same command for all the operations, and also make sure that the command is case insensitive.

        const command = process.argv[2]?.toLowerCase();
        switch (command) {
            case "add":
                addTask(process.argv[3]);
                break;
            case "delete":
                deleteTaskById(process.argv[3]);
                break;
            case "update":
                updateTask(process.argv[3], process.argv[4]);
                break;
            case "mark-done":
                updateStatus("done", process.argv[3]);
                break;
            case "mark-in-progress":
                updateStatus("in-progress", process.argv[3]);
                break;
            case "list":
                if(process.argv[3]){
                    listByStatus(process.argv[3]);
                }
                else listTasks();
                break;
            
            default:
                console.log("Invalid command. Please use add, delete, update, status, or list.");
            
        }
