# Interview Questions: Express.js Routing & Req/Res (Day 2)

## ❓ Interview Questions & Answers

### 1. Explain the differences between `req.params`, `req.query`, and `req.body`.
**Answer:**
*   **`req.params`**: Captured parameters from path wildcards (e.g., `/users/:id` captures `id`). Useful for identifying specific resources.
*   **`req.query`**: Parsed query strings from the URL (e.g., `/search?limit=10&page=2` contains `{ limit: '10', page: '2' }`). Useful for sorting, filtering, and paging.
*   **`req.body`**: Data submitted in the payload of POST/PUT requests (requires body-parser middleware like `express.json()`). Useful for creating or modifying resources.

---

### 2. How does `res.json()` differ from `res.send()`?
**Answer:**
*   `res.send()` can accept a String, Buffer, Array, or Object, and determines the content-type automatically.
*   `res.json()` specifically converts any passed object or array into a JSON string using `JSON.stringify()` and sets the header `Content-Type: application/json` explicitly.

---

### 3. What are HTTP Status Codes? List 5 key backend codes and their meaning.
**Answer:**
*   `200 OK`: Request succeeded.
*   `201 Created`: Request succeeded and a new resource was created.
*   `400 Bad Request`: Server cannot process request due to client error (e.g., invalid payload validation).
*   `404 Not Found`: Resource cannot be found.
*   `500 Internal Server Error`: The server encountered an unexpected error.
