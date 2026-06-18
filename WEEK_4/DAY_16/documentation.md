# Day 16: WebSockets & Socket.io Fundamentals

## 📖 Key Concepts

1. **HTTP vs WebSockets**:
   - **HTTP**: A unidirectional request-response protocol. The client must initiate requests to get updates.
   - **WebSockets**: A bi-directional, full-duplex, persistent TCP connection. Enables both client and server to push messages at any time.
2. **Handshake**: The client initiates an HTTP request with an `Upgrade: websocket` header. If the server supports it, it responds with status `101 Switching Protocols` and upgrades the TCP connection.
3. **Socket.io**: A wrapper library that abstracts WebSocket connections, providing fallback transports (like HTTP long-polling), room management, auto-reconnection, and custom events.

---

## 💻 Code Snippets

### Setting up Socket.io Server
`javascript
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Listening to custom event
  socket.on('chat_message', (data) => {
    console.log('Received:', data);
    // Send to everyone (broadcast)
    io.emit('chat_message', data);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

server.listen(3000);
`
