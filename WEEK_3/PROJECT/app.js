// Week 3 Project: Resume Reviewer API Starter Template
const express = require('express');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const { GoogleGenAI, Type } = require('@google/genai');
require('dotenv').config();

const app = express();

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 1 * 1024 * 1024 } // 1MB Limit
});

// TODO 1: Initialize GoogleGenAI client
// TODO 2: Set up a rate limiter (max 3 requests per minute) and mount on app
// TODO 3: Define the structured JSON responseSchema for Gemini (overallScore, strengths, weaknesses, customMockQuestions)
// TODO 4: Define POST route '/resume/review' accepting upload.single('resume')
// TODO 5: Read file text content from req.file.buffer.toString('utf8')
// TODO 6: Invoke model 'gemini-1.5-flash' with systemInstruction, responseSchema, and file contents
// TODO 7: Parse the structured JSON and return it to the client
// TODO 8: Catch errors and configure a global error middleware

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Week 3 Resume Reviewer project listening on port ${PORT}...`);
});
