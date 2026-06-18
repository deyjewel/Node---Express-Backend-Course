# Interview Questions: Node.js Basics (Day 1)

## ❓ Interview Questions & Answers

### 1. What is Node.js and why is it single-threaded? How does it handle highly concurrent operations?
**Answer:** Node.js is a server-side JavaScript runtime built on Chrome's V8 engine. It is single-threaded to avoid execution complexities like deadlocks, lock overhead, and thread scheduling. To handle concurrency, Node uses an asynchronous, non-blocking event-driven architecture powered by the **Event Loop** (via Libuv). I/O operations (like database queries or file reading) are delegated to the system/worker threads, freeing Node to handle other requests. Once completed, callbacks are fired sequentially.

---

### 2. What is the difference between blocking and non-blocking code in Node.js?
**Answer:**
*   **Blocking code:** Synchronous operations that stop the single thread from executing any further code until the current task finishes (e.g., `fs.readFileSync`).
*   **Non-blocking code:** Asynchronous operations that request a task, register a callback, and allow the main execution thread to continue working immediately (e.g., `fs.readFile`).

---

### 3. What is the role of the Event Loop? Explain call stack vs callback queue.
**Answer:** The Event Loop continuously monitors the **Call Stack** and the **Callback Queue**.
*   The **Call Stack** tracks the functions currently being executed (LIFO).
*   The **Callback Queue** holds callbacks of completed async tasks (FIFO).
*   When the Call Stack is empty, the Event Loop pushes the first callback from the Callback Queue onto the stack for execution.
