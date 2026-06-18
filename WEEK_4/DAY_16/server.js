// Socket.io basics live-coding template
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

// TODO 1: Bind Socket.io Server instance to HTTP server
// TODO 2: Listen for 'connection' event and print client ID
// TODO 3: Listen for client custom event 'ping_server' and respond with 'pong_client' event
// TODO 4: Listen for custom event 'message' and broadcast it to ALL connected sockets
// TODO 5: Log a message when a socket disconnects

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Socket.io native server is running on port ${PORT}...`);
});
