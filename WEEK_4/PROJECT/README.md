# Week 4 Project: Real-time Collaborative Chat & AI Copilot Chatroom

## 📋 Objectives
Build a fully scalable, real-time chatroom. Sockets can join chatrooms, broadcast messages, view cached message history stored in Redis, and interact with a Generative AI chatbot (@bot) that answers prompts dynamically.

## 🎯 Requirements
1. **WebSocket Integration (Socket.io)**:
   - Sockets connect and join a room named by the client (e.g., `room:gaming`).
   - Listen for `chat_message` event containing `{ room, text, sender }` and broadcast it to everyone in that room.
2. **Redis Caching**:
   - Every text message sent to a room must be pushed to a Redis List representing the room's history (e.g., `history:roomName`).
   - Maintain only the last **20 messages** in Redis (use `lPush` and `lTrim` commands).
   - When a user joins a room, retrieve the message history using `lRange` and emit a `history` event containing the messages to the user.
3. **AI Integration (Gemini API)**:
   - In `chat_message` handler, check if the message begins with **`@bot`** (e.g. `@bot explain recursion`).
   - If triggered, extract the prompt, call the Gemini API, and broadcast the AI response to the room with sender marked as `AI_Copilot`.
