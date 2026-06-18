# Interview Questions: Structured AI Outputs (Day 12)

## ❓ Interview Questions & Answers

### 1. Why is structured JSON output critical when integrating AI into backend systems?
**Answer:** Raw text output is unpredictable and variable. If an AI returns text (e.g., "Here are your items..."), it is extremely difficult to parse programmatically. Getting a guaranteed JSON structure allows the backend to validate fields, insert them directly into databases, and return consistent responses to API clients.

---

### 2. How do you handle schema validation errors when parsing AI responses?
**Answer:** Even with JSON schemas, there is a tiny probability the AI response could fail or contain invalid structures. In your code, you should wrap the `JSON.parse()` call in a try-catch block. If an error is caught, you can either:
1. Log the error and return a fallback structured error message.
2. Implement an automatic retry mechanism with a prompt reminding the model of the schema.

---

### 3. What is "few-shot prompting"?
**Answer:** Few-shot prompting is a technique where you provide the model with a few complete examples of inputs and desired outputs inside the prompt body. This guides the model to mimic the format, tone, and logic of the examples.
