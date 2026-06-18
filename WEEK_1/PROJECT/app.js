// Week 1 Project: Task Manager API Starter Template
const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(express.json());

const DB_PATH = path.join(__dirname, 'tasks.json');

// Helper methods for reading/writing JSON
async function readTasks() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function saveTasks(tasks) {
  await fs.writeFile(DB_PATH, JSON.stringify(tasks, null, 2), 'utf8');
}

// TODO 1: Write task validation middleware (check title & dueDate)
// TODO 2: Implement GET '/tasks' with optional query filters (completed, category)
// TODO 3: Implement GET '/tasks/:id' with 404 handler
// TODO 4: Implement POST '/tasks' with validation and dynamic ID generation
// TODO 5: Implement PUT '/tasks/:id' to update/replace task details
// TODO 6: Implement DELETE '/tasks/:id' to remove task
// TODO 7: Configure global 404 fallback and global Error-Handling middleware

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Week 1 Task Manager project listening on port ${PORT}...`);
});
