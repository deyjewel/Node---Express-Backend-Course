# Week 1 Project: RESTful Task Manager API

## 📋 Objectives
Build a fully functioning, file-based REST API for managing daily tasks. This project integrates routing, custom verification middlewares, async file storage, and global error handling.

## 🎯 Requirements
1. **Model Schema (Logical Structure)**:
   - `id`: Unique identifier (string or number).
   - `title`: String (required).
   - `description`: String (optional).
   - `completed`: Boolean (default `false`).
   - `category`: String (e.g. "Work", "Personal").
   - `dueDate`: Date String.

2. **Endpoints**:
   - `GET /tasks`: Retrieve all tasks. Optional filters via query string: `completed` (true/false) and `category`.
   - `GET /tasks/:id`: Retrieve details of a single task.
   - `POST /tasks`: Create a new task. Should run validation middleware to verify `title` is not empty.
   - `PUT /tasks/:id`: Replace a task.
   - `DELETE /tasks/:id`: Delete a task.

3. **Validation Middleware**:
   - Verify `title` is present and is a string.
   - Verify `dueDate` has a valid date string format.

4. **Error Handling**:
   - Gracefully return a `404` status for task IDs that do not exist.
   - Global error handler returning standard JSON body.
