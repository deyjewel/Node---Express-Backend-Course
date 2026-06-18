# Interview Questions: REST API & File Persistence (Day 4)

## ❓ Interview Questions & Answers

### 1. Explain the difference between PUT and PATCH HTTP methods.
**Answer:**
*   **`PUT`** is used to replace an existing resource entirely. The request body must contain the complete payload of the updated resource.
*   **`PATCH`** is used to apply partial modifications to a resource. The payload only contains the fields to be updated.

---

### 2. Why is performing synchronous file operations (like `fs.writeFileSync`) discouraged in production backend APIs?
**Answer:** Node.js runs on a single main thread. Synchronous calls block that thread completely until the operation concludes (e.g., waiting for slow hard disks). During this time, the server cannot accept, route, or execute any other network requests. Asynchronous calls offload I/O to worker threads, ensuring the main thread remains free.

---

### 3. What are the benefits of using the `fs/promises` library?
**Answer:** `fs/promises` wraps standard file operations in JavaScript Promises. This allows developers to use cleaner, synchronous-looking `async/await` blocks instead of nested callback functions ("callback hell") or blocking synchronous methods.
