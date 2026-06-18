# Day 2: Express.js Routing & Request/Response

## 📖 Key Concepts

1. **Express.js Framework**: A minimalist web framework for Node.js that simplifies routing, middleware, templates, and server configurations.
2. **Basic Routing**: Associating HTTP verbs (GET, POST, PUT, DELETE) with handler functions for specific URL paths.
3. **Request (`req`) Object**: Represents the incoming HTTP request. Important attributes:
   - `req.params`: Object containing route parameters (e.g., `/user/:id` $\rightarrow$ `req.params.id`).
   - `req.query`: Object containing URL query parameters (e.g., `/search?q=node` $\rightarrow$ `req.query.q`).
   - `req.body`: Contains key-value pairs of data submitted in the request body (requires body-parsing middleware).
4. **Response (`res`) Object**: Represents the outgoing HTTP response. Important methods:
   - `res.send()`: Sends a basic HTTP response of various types.
   - `res.json()`: Sends a JSON response (automatically sets correct content headers).
   - `res.status(code)`: Sets the HTTP status code (can be chained with send/json).

---

## 💻 Code Snippets

### Basic Express Routing
```javascript
const express = require('express');
const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies

// Route Parameter
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ id: userId, name: `User ${userId}` });
});

// Query Parameter
app.get('/search', (req, res) => {
  const query = req.query.term;
  res.json({ searchResults: [], query: query });
});

// POST payload handling
app.post('/users', (req, res) => {
  const newUser = req.body;
  res.status(201).json({ message: 'Created successfully', user: newUser });
});

app.listen(3000);
```
