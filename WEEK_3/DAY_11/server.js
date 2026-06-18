// Gemini API integration live-coding template
const express = require('express');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
app.use(express.json());

// TODO 1: Initialize GoogleGenAI SDK using process.env.GEMINI_API_KEY
// TODO 2: Define POST route '/ask' to accept { prompt: string }
// TODO 3: Call model 'gemini-1.5-flash' using ai.models.generateContent
// TODO 4: Return JSON response containing the text content
// TODO 5: Gracefully handle errors and return a 500 status code

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Gemini SDK server is running on port ${PORT}...`);
});
