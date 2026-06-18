# Interview Questions: Auth, Bcrypt & JWT (Day 8)

## ❓ Interview Questions & Answers

### 1. Why is salting necessary when hashing passwords?
**Answer:** If users share identical passwords, standard hashing functions yield identical hash results. Attackers use pre-calculated lists of password hashes called "rainbow tables" to decode stolen hashes. A **salt** is unique random data added to each password before hashing. This ensures two users with the same password have completely unique database hashes, defeating rainbow table attacks.

---

### 2. Describe the structure of a JSON Web Token (JWT).
**Answer:** A JWT is a string divided into three sections separated by periods (`.`):
*   **Header:** Identifies the signature algorithm (e.g., HS256).
*   **Payload:** Contains data claims about the user (e.g., user ID, permissions, expiration time).
*   **Signature:** Formed by signing the Base64-encoded Header and Payload with a secure secret key, ensuring the token cannot be falsified or modified.

---

### 3. What is the difference between Stateful and Stateless authentication?
**Answer:**
*   **Stateful:** The server creates a session identifier stored in a database/memory cache (e.g., Express-Session) and sends a cookie to the client. The server must check this database storage on every request.
*   **Stateless:** The server signs a JWT containing user claims and sends it to the client. The client sends the JWT in headers on subsequent calls. The server validates the token cryptographically without querying session databases.
