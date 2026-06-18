# 🚀 4-Week Node.js & Express Backend Development Course

Welcome to the **Node.js & Express Backend Development Course**! This is a comprehensive, hands-on, 4-week program designed to take you from backend fundamentals to building highly scalable, real-time, database-driven APIs integrated with Generative AI capabilities.

> [!NOTE]
> New to web development? Read our **[Networking Basics Guide](file:///Users/ronitjaipraash/Desktop/Github%20Sessions/node-express-session/NETWORKING_BASICS.md)** first to learn about client-server architecture, HTTP requests, status codes, APIs, and databases!

## 📖 Course Overview

As this repository is shared for live learning:
*   **Documentation:** Every folder contains a `documentation.md` containing the complete theory, design patterns, and final code snippets.
*   **Interview Questions:** Each day contains an `interview_questions.md` containing theoretical interview questions (easy to intermediate) to test your conceptual knowledge.
*   **Live Coding Templates:** The code files (e.g., `server.js` or `app.js`) are left as incomplete skeletons with descriptive `TODO` comments. You will code these live during our daily sessions!

---

## 📅 Weekly Curriculum

### 📦 Week 1: Node.js & Express Foundations
*   **Day 1:** Node.js Runtime & HTTP Module (creating a raw server, handling basic requests).
*   **Day 2:** Express.js Basics, Routing, and the Request/Response cycle.
*   **Day 3:** Middleware Architecture & Global Error Handling.
*   **Day 4:** Building a File-Based REST API (CRUD operations persisting data to JSON files).
*   **Day 5 (Weekly Project):** **RESTful Task Manager API** (A complete tasks CRUD system with payload validation and file-based state).

### 🗄️ Week 2: Databases, Security & Authentication (MongoDB)
*   **Day 6:** Intro to NoSQL & Mongoose (database connection, defining schemas, models).
*   **Day 7:** Mongoose Queries, Schemas, Relationships, and CRUD integration.
*   **Day 8:** User Authentication (Password hashing with `bcryptjs` and creating JWTs).
*   **Day 9:** Custom Authorization Middlewares & Protected Routes.
*   **Day 10 (Weekly Project):** **Secure Contact Manager API** (User register/login, authorization headers, and database CRUD operations for contact directories).

### 🤖 Week 3: Integrating Gen AI & File Uploads (Gemini API)
*   **Day 11:** Generative AI Concepts & Google Gemini API Integration (`@google/generative-ai`).
*   **Day 12:** Prompt Engineering & Requesting Structured JSON Outputs from LLMs.
*   **Day 13:** Processing File/Image Uploads in Express (using `multer`) and Multimodal Input prompts.
*   **Day 14:** API Performance: Rate Limiting & Response Caching.
*   **Day 15 (Weekly Project):** **AI-Powered Resume Reviewer & Interview Prep Portal** (Upload resumes, run Gemini diagnostics, and produce custom mock questions).

### ⚡ Week 4: Real-time Communication & Scaling (WebSockets & Redis)
*   **Day 16:** WebSockets Fundamentals & Setting up `socket.io` in Express.
*   **Day 17:** Real-time event broadcasting, rooms, namespaces, and chat structure.
*   **Day 18:** In-memory caching using Redis to speed up database queries.
*   **Day 19:** Async Background Jobs & Task Queues using Bull/Redis.
*   **Day 20 (Weekly Project):** **Real-time Collaborative Chat & AI Copilot Chatroom** (WebSocket chatroom, Redis caching of historical messages, and an automated AI assistant chatbot).

---

## 🛠️ Prerequisites & Setup

To run this course locally, you will need to install:
1.  **Node.js** (v18.x or higher)
2.  **MongoDB** (Local instance or MongoDB Atlas account)
3.  **Redis** (Local Redis server or Redis Cloud account)
4.  **Google Gemini API Key** (Get a free key from Google AI Studio)

### 🚀 Getting Started

1.  **Clone the Repository:**
    ```bash
    git clone <your-repo-link>
    cd node-express-session
    ```

2.  **Install All Dependencies:**
    We have a unified `package.json` at the root containing all packages for the 4-week course.
    ```bash
    npm install
    ```

3.  **Setup Environment Variables:**
    Create a `.env` file in the root directory and add the following keys:
    ```env
    PORT=3000
    MONGODB_URI=mongodb://localhost:27017/backend_course
    JWT_SECRET=your_jwt_super_secret_key
    GEMINI_API_KEY=your_google_gemini_api_key
    REDIS_HOST=127.0.0.1
    REDIS_PORT=6379
    ```

4.  **How to Run a Daily Session:**
    Navigate to the corresponding day's folder, open the `server.js` or `app.js`, and start the development server using:
    ```bash
    # Inside a specific DAY directory
    node server.js
    ```
