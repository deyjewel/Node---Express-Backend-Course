# Interview Questions: Auth Middleware & JWT Verification (Day 9)

## ❓ Interview Questions & Answers

### 1. How does the server verify a JWT? Does it need to query a database to execute this?
**Answer:** The server does not query a database for stateless tokens. It decodes the Base64 Header and Payload, hashes them together using the algorithm specified in the header and the local secret key, and compares the resulting signature with the signature appended to the incoming token. If they match, the token is verified.

---

### 2. What is the purpose of passing user data inside the `req` object (e.g., `req.user = decoded`)?
**Answer:** Variables inside standard middleware functions have local scope. To share decoded user data (like user ID) with subsequent route handlers in the execution stack, we append it to the request object (`req`), which persists throughout the entire request lifecycle.

---

### 3. What is the difference between a 401 Unauthorized status and a 403 Forbidden status?
**Answer:**
*   **`401 Unauthorized`:** The request lacks credentials or they are invalid. The client must authenticate first (e.g., provide a token).
*   **`403 Forbidden`:** The server understands who the user is, but the authenticated user lacks the authorization permissions to access that specific resource.
