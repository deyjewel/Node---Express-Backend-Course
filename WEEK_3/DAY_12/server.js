// Structured JSON AI live-coding template
const express = require('express');
const { GoogleGenAI, Type } = require('@google/genai');
require('dotenv').config();

const app = express();
app.use(express.json());

// TODO 1: Initialize GoogleGenAI client
// TODO 2: Define a JSON Schema for study flashcards: properties { word: string, definition: string, category: string }
// TODO 3: Implement POST '/generate-flashcards' taking { topic: string }
// TODO 4: Request Gemini output using responseMimeType: 'application/json' and the schema
// TODO 5: Parse and return the JSON array of flashcards

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Structured AI server is running on port ${PORT}...`);
});
