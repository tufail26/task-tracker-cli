# Task Tracker CLI

A lightweight command-line application built with **JavaScript and Node.js** to manage daily tasks.

Task Tracker allows you to add, update, delete, and track tasks directly from your terminal. It uses a local JSON file to store task data, so your tasks remain available between application runs.

## Features

- **Add tasks** with a unique ID.
- **Update tasks** by changing their descriptions.
- **Delete tasks** using their IDs.
- **Mark tasks as in progress** when you start working on them.
- **Mark tasks as done** when completed.
- **List all tasks** stored in the application.
- **Filter tasks** by status: `todo`, `in-progress`, or `done`.
- **Persistent storage** using a local JSON file.
- **Input validation** for task descriptions, IDs, and statuses.

## Tech Stack

| Technology         | Purpose                   |
| ------------------ | ------------------------- |
| JavaScript         | Application logic         |
| Node.js            | JavaScript runtime        |
| File System (`fs`) | Reading and writing files |
| JSON               | Persistent task storage   |
| Git & GitHub       | Version control           |

No external libraries or frameworks are used.

## Project Structure

```text
task-tracker-cli/
│
├── task-cli.js    # Main CLI application
├── task.json      # Stores task data
└── README.md      # Project documentation
```

The `task.json` file is automatically created with an empty array if it does not exist.

## Prerequisites

Make sure you have Node.js installed.

Check your installation:

```bash
node --version
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/tufail26/task-tracker-cli.git
```

### 2. Navigate to the project directory

```bash
cd task-tracker-cli
```

### 3. Run the application

No installation or dependency setup is required.

Use Node.js to execute the application:

```bash
node task-cli.js
```

## Usage

All commands are executed from the project directory.

### 1. Add a Task

Add a new task by providing a description:

```bash
node task-cli.js add "Learn JavaScript"
```

The application creates a task with a unique ID, default status, and timestamps.

### 2. Update a Task

Update the description of an existing task:

```bash
node task-cli.js update 1 "Learn Node.js"
```

### 3. Delete a Task

Delete a task using its ID:

```bash
node task-cli.js delete 1
```

### 4. Mark a Task as In Progress

```bash
node task-cli.js mark-in-progress 1
```

### 5. Mark a Task as Done

```bash
node task-cli.js mark-done 1
```

### 6. List All Tasks

```bash
node task-cli.js list
```

### 7. List Tasks by Status

Show completed tasks:

```bash
node task-cli.js list done
```

Show pending tasks:

```bash
node task-cli.js list todo
```

Show tasks currently in progress:

```bash
node task-cli.js list in-progress
```

## Data Storage

Tasks are stored locally in `task.json` in JSON format.

Each task contains the following properties:

| Property      | Description                                  |
| ------------- | -------------------------------------------- |
| `id`          | Unique identifier of the task                |
| `description` | Description of the task                      |
| `status`      | Current task status                          |
| `createdAt`   | Date and time when the task was created      |
| `updatedAt`   | Date and time when the task was last updated |

### Example Task

```json
{
  "id": 1,
  "description": "Learn JavaScript",
  "status": "todo",
  "createdAt": "2026-12-15T10:00:00.000Z",
  "updatedAt": "2026-12-15T10:00:00.000Z"
}
```

### Task Statuses

| Status        | Meaning                           |
| ------------- | --------------------------------- |
| `todo`        | Task has not been started         |
| `in-progress` | Task is currently being worked on |
| `done`        | Task has been completed           |

## How It Works

The application follows a simple workflow:

1. **Initialize:** Check whether `task.json` exists. Create it if necessary.
2. **Load:** Read the JSON file and parse its contents into a JavaScript array.
3. **Process:** Read the command and arguments using `process.argv`.
4. **Execute:** Call the appropriate function to add, update, delete, change status, or list tasks.
5. **Save:** Convert the updated task array into JSON using `JSON.stringify()` and write it to `task.json`.

This approach keeps the application simple while demonstrating file handling, data manipulation, and command-line programming.

## Concepts Practiced

Building this project helped me practice:

- JavaScript functions and arrow functions.
- Arrays and objects.
- Array methods such as `map()`, `filter()`, `findIndex()`, and `splice()`.
- JSON parsing and serialization.
- Node.js filesystem operations.
- Command-line argument handling with `process.argv`.
- Input validation and conditional logic.
- Working with dates using `Date` and `toISOString()`.
- Git and GitHub version control.

## Future Improvements

Possible enhancements:

- Add automated tests.
- Improve handling of corrupted or invalid JSON files.
- Add task priorities and due dates.
- Improve terminal output and formatting.
- Add support for a globally accessible CLI command.

## Author

**Md Tufail Ahmad**

GitHub: [@tufail26](https://github.com/tufail26)

## Project Link

[Task Tracker CLI – GitHub Repository](https://github.com/tufail26/task-tracker-cli)

