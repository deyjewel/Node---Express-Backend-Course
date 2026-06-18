# Interview Questions: Express Middlewares (Day 3)

## ❓ Interview Questions & Answers

### 1. What is Express middleware and how does the `next()` function work?
**Answer:** Middleware is a function that sits between the incoming request and final route handlers. It can modify `req` or `res`, run security checks, log details, or end the cycle. The `next()` function signals to Express that the current middleware has finished its execution and control should pass to the next middleware in the chain.

---

### 2. What is unique about an Error-Handling middleware's signature?
**Answer:** An error-handling middleware must declare exactly **four arguments** in its function signature: `(err, req, res, next)`. Even if you do not use `next`, the signature must contain it, otherwise Express will treat it as a standard application middleware.

---

### 3. What happens if an error occurs in an asynchronous block (like a database query) and how must you handle it in Express?
**Answer:** If an error occurs in synchronous code, Express catches it automatically. In **asynchronous** code (e.g., inside `setTimeout` or a promise callback), Express cannot catch it. You must catch the error manually and pass it to `next(error)` so it reaches the global error handler, otherwise the server might crash.
