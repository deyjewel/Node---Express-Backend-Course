// Express Middlewares & Error Handling live-coding template
const express = require('express');
const app = express();

// TODO 1: Write application-level logging middleware tracking: timestamp, method, path
// TODO 2: Write custom guard middleware that checks if req.headers['authorization'] === 'secret-token'
// TODO 3: Define a GET route '/data' that uses the guard middleware
// TODO 4: Define a GET route '/trigger-error' that creates a new Error and calls next(error)
// TODO 5: Define a Global Error Handler at the bottom of the script that handles and prints the error message in JSON

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Middleware server is waiting for live coding on port ${PORT}...`);
});
