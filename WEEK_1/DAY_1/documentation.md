# Day 1: Node.js Basics & HTTP Module

## 📖 Key Concepts

1. **Node.js Runtime**: Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 engine. It allows execution of JS code server-side.
2. **Event Loop**: Node's asynchronous, non-blocking single-threaded architecture. Calls are placed in the **Call Stack**, async operations offloaded to system threads (via Libuv), and callbacks pushed to the **Callback Queue** (or Microtask Queue for Promises) to run when stack is empty.
3. **File System (`fs`) Module**: Provides APIs to interact with the file system. Always prefer asynchronous methods (`fs.readFile`) over synchronous ones (`fs.readFileSync`) to prevent blocking the Event Loop.
4. **HTTP Module**: The built-in module used to create web servers and handle network requests natively.

---

## 💻 Code Snippets

### A Native HTTP Server in Node.js
```javascript
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Node.js HTTP Server!');
  } else if (req.url === '/async-file') {
    fs.readFile('info.txt', 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end(data);
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(3000, () => {
  console.log('Server is running on port 3000');
});
```
