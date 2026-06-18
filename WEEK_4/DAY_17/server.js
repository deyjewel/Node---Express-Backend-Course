// Socket.io Rooms live-coding template
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
  // TODO 1: Listen for 'join_room' event, adding socket to room using socket.join(roomName)
  // TODO 2: Broadcast a notification to all OTHER users in the room that a user joined
  // TODO 3: Listen for 'send_msg' event containing { room, text }
  // TODO 4: Emit the message to all users in that specific room using io.to(room).emit
  // TODO 5: Listen for 'leave_room' event, removing socket using socket.leave(roomName)
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Socket.io Rooms server running on port ${PORT}...`);
});
