# Day 3: Express Middlewares & Error Handling

## 📖 Key Concepts

1. **Middleware Pipeline**: Functions that execute sequentially during the request-response cycle. They have access to `req`, `res`, and the `next` function in the application’s request-response lifecycle.
2. **`next()` Function**: Pass control to the next middleware in the pipeline. If not called, the request hangs forever unless a response is sent.
3. **Categories of Middlewares**:
   - **Application-level**: Bound to `app` object using `app.use()`.
   - **Router-level**: Bound to instances of `express.Router()`.
   - **Built-in**: e.g., `express.static`, `express.json()`.
   - **Error-handling**: Middlewares that take 4 parameters: `(err, req, res, next)`.
4. **Global Error Handler**: A specialized middleware placed at the end of the routing pipeline. Catch any errors thrown in routes and return standard JSON error responses.

---

## 💻 Code Snippets

### Logging and Error-Handling Middlewares
```javascript
const express = require('express');
const app = express();

// Custom Application Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Pass control
});

// Target route throwing error
app.get('/broken', (req, res, next) => {
  const error = new Error('Database connection failed');
  error.status = 500;
  next(error); // Pass error to global error handler
});

// Global Error Handler (Must have 4 arguments)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Something went wrong',
  });
});

app.listen(3000);
```
