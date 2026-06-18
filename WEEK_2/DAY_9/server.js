// Route Protection live-coding template
const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const JWT_SECRET = 'temporary_class_secret';

// TODO 1: Implement an authorization middleware checking req.headers['authorization']
// TODO 2: Ensure token begins with 'Bearer ' and verify signature
// TODO 3: Extract payload and append it to req.user
// TODO 4: Define a protected GET route '/profile' that returns req.user if token is valid
// TODO 5: Reject invalid tokens with status 403 and missing headers with status 401

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Authorization middleware server is running on port ${PORT}...`);
});
