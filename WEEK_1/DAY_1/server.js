// Native Node.js HTTP Server live-coding template
const http = require('http');
const fs = require('fs');
const path = require('path');

// TODO 1: Create a data.json file programmatically or place one in this directory
// TODO 2: Initialize an HTTP server using http.createServer
// TODO 3: Handle request URL '/': Serve text 'Hello World'
// TODO 4: Handle request URL '/data': Asynchronously read data.json and serve as JSON response
// TODO 5: Start the server on port 3000 and print a confirmation message

const server = http.createServer((req, res) => {
  // Add your logic here during the live session
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is waiting for live coding on port ${PORT}...`);
});
