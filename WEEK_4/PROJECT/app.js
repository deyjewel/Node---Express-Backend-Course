// Week 4 Project: Real-time AI Chatroom Starter Template
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const redis = require('redis');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// TODO 1: Initialize Socket.io Server (io)
// TODO 2: Initialize Redis Client and connect
// TODO 3: Initialize GoogleGenAI client
// TODO 4: Listen for Socket connection
// TODO 5: Implement 'join_room' event:
//         - socket.join(room)
//         - Retrieve historical messages from Redis List 'history:roomName' using lRange
//         - Emit 'room_history' containing messages back to the connecting socket
// TODO 6: Implement 'chat_message' event:
//         - Push new message object { sender, text } to Redis List 'history:roomName'
//         - Trim list to keep only latest 20 messages (lTrim)
//         - Broadcast 'new_message' to everyone in the room
//         - Check if text starts with '@bot'
//         - If yes, extract prompt, generate response from Gemini, and broadcast it to the room

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Week 4 final project server listening on port ${PORT}...`);
});
