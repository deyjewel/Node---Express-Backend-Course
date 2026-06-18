# Interview Questions: Job Queues (Day 19)

## ❓ Interview Questions & Answers

### 1. Why should we avoid processing heavy tasks (like sending emails or video encoding) inside standard HTTP route handlers?
**Answer:** Node.js runs on a single main thread. Executing heavy synchronous computations blocks the thread, making the server unresponsive. Even with asynchronous tasks, slow network requests (like waiting for a third-party email API) keep the HTTP request hanging, consuming server socket connections, causing timeouts, and degrading user experience.

---

### 2. How does Bull use Redis to manage job states?
**Answer:** Bull uses Redis to store job data structures (JSON strings) and manage queues using Redis lists/sorted sets. It leverages atomic operations to move job IDs between different Redis lists (e.g. from `wait` to `active`, then `completed` or `failed`), ensuring that multiple workers can pull jobs concurrently without processing the same job twice.

---

### 3. What is the difference between Job attempts and backoff?
**Answer:**
*   **Attempts:** The maximum number of times a worker will try to process a job if it throws an error before marking it as failed.
*   **Backoff:** The delay duration (or algorithm, like exponential backoff) between failed attempts, preventing the worker from overloading a failing resource immediately.
