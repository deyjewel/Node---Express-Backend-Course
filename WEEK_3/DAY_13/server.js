// File Uploads & Multimodal AI live-coding template
const express = require('express');
const multer = require('multer');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB limit

// TODO 1: Initialize GoogleGenAI client
// TODO 2: Define POST '/describe-image' route using upload.single('photo')
// TODO 3: Convert req.file.buffer to Base64
// TODO 4: Format file as inlineData with appropriate mimeType
// TODO 5: Call Gemini API using model 'gemini-1.5-flash' and text prompt + inlineData image
// TODO 6: Return the descriptive text

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Multimodal AI server is running on port ${PORT}...`);
});
