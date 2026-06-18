# Week 3 Project: AI-Powered Resume Reviewer & Interview Prep Portal

## 📋 Objectives
Build a backend system that accepts resume uploads, runs AI-powered analysis via the Google Gemini API, and produces structured JSON containing evaluation metrics and customized mock interview questions.

## 🎯 Requirements
1. **API Endpoints**:
   - `POST /resume/review`: Accepts a multipart/form-data upload containing a text resume file (`.txt`).
     - Extracts the text content.
     - Sends it to the Gemini model with specific system instructions.
     - The AI must output JSON conforming to a specific schema containing a feedback score, strengths, weaknesses, and a list of mock questions.
2. **JSON Schema for Gemini**:
   - `overallScore`: Number (1-100).
   - `strengths`: Array of Strings.
   - `weaknesses`: Array of Strings.
   - `customMockQuestions`: Array of Objects, each containing:
     - `question`: String.
     - `targetAnswerSkill`: String (what skill this question tests).
3. **Security / Control**:
   - Implement a rate limiter to prevent server flooding (maximum 3 uploads per minute per IP address).
   - Return standard 400 errors if no file is sent, or if file type is not plain text.
