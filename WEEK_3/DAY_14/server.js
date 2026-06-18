// Rate limiting & Caching live-coding template
const express = require('express');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
app.use(express.json());

// Simple cache Map
const promptCache = new Map();

// TODO 1: Configure a rate limiter (max 5 requests per 30 seconds) and mount on app
// TODO 2: Create a POST route '/explain' taking { term: string }
// TODO 3: Check if term exists in promptCache. If yes, return the cached text instantly
// TODO 4: If cache miss, construct a GoogleGenAI request to explain the term
// TODO 5: Store the AI response in promptCache and return the text to the client

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Rate limiting & Caching server is running on port ${PORT}...`);
});
