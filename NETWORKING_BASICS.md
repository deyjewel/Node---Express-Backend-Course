# 🌐 Basics of Web Networking: Client-Server Architecture & APIs

This document covers the fundamental concepts of web systems, explaining how frontends and backends communicate, what HTTP requests/responses are, status codes, APIs, databases, and how all these components fit together.

---

## 🏛️ 1. Client-Server Architecture

Web applications operate on the **Client-Server Model**. 
*   **The Client (Frontend):** The user interface (UI) that the user interacts with (e.g., a web browser, mobile app, desktop program). It displays data and captures user input.
*   **The Server (Backend):** The logical engine hosted on a remote computer. It handles security, runs business logic, communicates with databases, and exposes endpoints (APIs) for clients to read or write data.

### Request-Response Cycle
Communication is always initiated by the client. The client sends a **Request**, and the server responds with a **Response**.

```mermaid
sequenceDiagram
    actor User as User (Action)
    participant Client as Client (Frontend / Browser)
    participant Server as Server (Backend / Express)
    
    User->>Client: Clicks "Load Tasks"
    Note over Client: Formulates HTTP Request
    Client->>Server: HTTP GET /tasks (Request)
    Note over Server: Processes logic, queries DB
    Server->>Client: HTTP 200 OK [JSON Data] (Response)
    Note over Client: Parses JSON, renders UI
    Client->>User: Displays Task List on screen
```

---

## 📨 2. Understanding HTTP (HyperText Transfer Protocol)

HTTP is the standard language of the Web. It defines the structure of messages exchanged between clients and servers.

### A. The HTTP Request
An HTTP request sent by a client consists of four main parts:

1.  **HTTP Method (Verb):** Specifies the action the client wants to perform:
    *   `GET`: Retrieve data (no modification).
    *   `POST`: Submit/Create new data.
    *   `PUT`: Replace an existing resource entirely.
    *   `PATCH`: Modify part of an existing resource.
    *   `DELETE`: Remove a resource.
2.  **URL (Uniform Resource Locator):** The address where the resource is hosted (e.g., `https://api.example.com/v1/users`).
3.  **Headers:** Key-value pairs containing metadata about the request (e.g., `Content-Type: application/json` tells the server the body is JSON; `Authorization: Bearer <token>` holds login keys).
4.  **Body (Payload):** The actual data being sent to the server (primarily used with `POST`, `PUT`, and `PATCH`).

```text
POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer token123

{
  "username": "coder101",
  "email": "coder@example.com"
}
```

---

### B. The HTTP Response
The response sent by the server back to the client contains:

1.  **Status Code:** A three-digit number representing the result of the request.
2.  **Response Headers:** Metadata about the response (e.g., `Content-Type: application/json`, `Set-Cookie`).
3.  **Response Body:** The data returned (typically HTML, files, or JSON text).

```text
HTTP/1.1 210 Created
Content-Type: application/json

{
  "success": true,
  "message": "User registered successfully",
  "userId": "98765"
}
```

---

## 🚦 3. HTTP Status Codes Quick Reference

Status codes are grouped into five ranges based on their category:

| Range | Category | Purpose | Examples |
| :--- | :--- | :--- | :--- |
| **1xx** | Informational | Request received, continuing process. | `101 Switching Protocols` (WebSocket upgrade) |
| **2xx** | Success | Action was successfully received and accepted. | `200 OK` (Standard success), `201 Created` (POST success) |
| **3xx** | Redirection | Further action needs to be taken by client. | `301 Moved Permanently`, `304 Not Modified` (Use local cache) |
| **4xx** | Client Error | Request contains bad syntax or cannot be fulfilled. | `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `429 Rate Limit` |
| **5xx** | Server Error | The server failed to fulfill an apparently valid request. | `500 Internal Error`, `502 Bad Gateway`, `503 Service Unavailable` |

---

## 🔌 4. What is an API?

An **API (Application Programming Interface)** is a software intermediary that allows two separate applications to talk to each other. 

In modern web development, we build **Web REST APIs** on the backend. The backend defines a list of addresses (endpoints) that the frontend can call to get or update resources. 

### JSON: The Language of APIs
APIs send and receive data in **JSON (JavaScript Object Notation)** format. JSON is a lightweight text format that is easy for humans to read/write and easy for computers to parse.

```json
{
  "courseName": "Express Backend Engineering",
  "weeks": 4,
  "active": true,
  "skills": ["Express", "MongoDB", "Gemini AI", "Redis"]
}
```

---

## 🗄️ 5. What is a Database (DB)?

A backend server's memory is volatile—if the server restarts, all variables and in-memory data are wiped out. To save information permanently (persist state), servers write to a **Database**.

There are two major database families:

```mermaid
graph TD
    DB[Database Management Systems] --> SQL[SQL / Relational]
    DB --> NoSQL[NoSQL / Non-Relational]
    
    SQL --> SQL_Ex["Tables & Schemas<br/>(e.g., PostgreSQL, MySQL)"]
    NoSQL --> NoSQL_Ex["JSON-like Documents<br/>(e.g., MongoDB, Redis)"]
    
    style SQL fill:#3a0ca3,stroke:#7209b7,stroke-width:2px,color:#fff
    style NoSQL fill:#f72585,stroke:#b5179e,stroke-width:2px,color:#fff
```

### SQL vs. NoSQL
*   **Relational (SQL):** Organizes data into tables with pre-defined rows and columns. Relationships are enforced strictly via foreign keys. Best for transaction-heavy systems (like banks) requiring structured consistency.
*   **Non-Relational (NoSQL):** Stores data in flexible formats, such as collections of JSON-like documents. Best for rapid iteration, horizontal scaling, and storing complex hierarchical structures without rigid tables.

---

## 🔄 6. How Frontend and Backend Interact (The Big Picture)

The flowchart below traces a user loading and adding elements to an application:

```mermaid
flowchart TD
    %% Styling
    classDef browser fill:#3a0ca3,stroke:#7209b7,stroke-width:2px,color:#fff;
    classDef server fill:#38b000,stroke:#007200,stroke-width:2px,color:#fff;
    classDef db fill:#f72585,stroke:#b5179e,stroke-width:2px,color:#fff;

    Start([1. User opens Browser]):::browser
    FetchAction[2. Frontend makes HTTP Fetch Request\nGET /contacts with Auth Token]:::browser
    
    RouteMatch[3. Express Router receives request\nChecks Authentication middleware]:::server
    AuthCheck{token valid?}:::server
    
    RejectRequest[4. Return 401 Unauthorized]:::server
    QueryDB[5. Database Query\nFind contacts where owner = userId]:::db
    
    SendJSON[6. Server format contacts as JSON\nSends HTTP 200 OK Response]:::server
    RenderUI[7. Frontend parses JSON array\nRenders contacts UI on screen]:::browser

    Start --> FetchAction
    FetchAction --> RouteMatch
    RouteMatch --> AuthCheck
    AuthCheck -- No --> RejectRequest
    AuthCheck -- Yes --> QueryDB
    QueryDB --> SendJSON
    SendJSON --> RenderUI
```

### CORS: Cross-Origin Resource Sharing
By default, web browsers block frontends from reading API data from different domain addresses for safety reasons. To allow your frontend app (e.g., running on `http://localhost:5173`) to call your Express backend (e.g., running on `http://localhost:3000`), the backend must send a header allowing it. We use the **`cors`** middleware in Express to manage this:
```javascript
const cors = require('cors');
app.use(cors()); // Allows all origins to access API
```
