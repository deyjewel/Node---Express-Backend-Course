# Interview Questions: WebSockets (Day 16)

## ❓ Interview Questions & Answers

### 1. What is the difference between HTTP and WebSockets?
**Answer:**
*   **HTTP:** Unidirectional, stateless, short-lived. Every transaction requires a new request/response cycle. The client always pulls data.
*   **WebSockets:** Bi-directional, stateful, persistent. The connection stays open over a single TCP socket, allowing both server and client to push data in real-time.

---

### 2. How is a WebSocket connection initiated?
**Answer:** The connection begins with an **HTTP Handshake**. The client sends an Upgrade request (`Upgrade: websocket` and `Connection: Upgrade` headers). If the server accepts, it responds with HTTP status **`101 Switching Protocols`**, establishing the persistent WebSocket connection.

---

### 3. How do you implement authentication in WebSockets?
**Answer:** Because WebSockets begin with an HTTP handshake, you can validate credentials during this phase. In Socket.io, you can use connection middlewares:
`javascript
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  // Verify JWT, if valid, append user to socket: socket.user = decoded; next();
  // If invalid: next(new Error('Authentication error'));
});
`
