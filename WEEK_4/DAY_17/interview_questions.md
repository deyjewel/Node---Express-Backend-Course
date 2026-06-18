# Interview Questions: Socket.io Rooms (Day 17)

## ❓ Interview Questions & Answers

### 1. Are Socket.io rooms saved in a database by default?
**Answer:** No. Socket.io rooms are saved strictly **in-memory** on the server's RAM using a component called the **Adapter**. If the server crashes or restarts, all room associations are lost. If you scale to multiple servers, users on Server A cannot communicate with users in the same room on Server B without configuring a distributed adapter (like the Socket.io Redis Adapter).

---

### 2. Explain the difference between `io.to('room').emit()` and `socket.to('room').emit()`.
**Answer:**
*   **`io.to('room').emit()`** sends the event to **every** client in that room, including the client who initiated the request.
*   **`socket.to('room').emit()`** sends the event to every client in that room **except the sender** (broadcasting to others).

---

### 3. What is the difference between Namespaces and Rooms?
**Answer:**
*   **Namespaces:** Broad, separate logical connections built over the same TCP link (e.g., `/admin` vs `/chat`). They have separate authorization rules and different code handlers.
*   **Rooms:** Temporary sub-channels inside a namespace created dynamically for targeted messaging (e.g., `room_102`).
