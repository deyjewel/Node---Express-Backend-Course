# Day 17: Socket.io Rooms & Broadcasts

## 📖 Key Concepts

1. **Rooms**: Virtual channels that sockets can join and leave. Used to segment users into sub-groups (e.g. chat rooms, multiplayer games) without broadcasting to everyone.
2. **Managing Rooms**:
   - `socket.join('room_name')`: Add the client socket to a room.
   - `socket.leave('room_name')`: Remove the client from a room.
3. **Room-Specific Emits**:
   - `io.to('room_name').emit(...)`: Broadcast to *all* clients inside the room.
   - `socket.to('room_name').emit(...)`: Broadcast to all clients inside the room *except* the sender.

---

## 💻 Code Snippets

### Join and Emit to Rooms
`javascript
io.on('connection', (socket) => {
  
  // Client requests to join a room
  socket.on('join_chat', (roomName) => {
    socket.join(roomName);
    console.log(`Socket ${socket.id} joined ${roomName}`);
    // Broadcast to room that a new user joined
    socket.to(roomName).emit('sys_message', `User ${socket.id} joined.`);
  });

  // Message sent to a specific room
  socket.on('room_message', (data) => {
    const { room, message } = data;
    io.to(room).emit('new_message', { sender: socket.id, text: message });
  });
});
`
