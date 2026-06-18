// Hashing & JWT Login live-coding template
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const JWT_SECRET = 'temporary_class_secret';
const users = []; // In-memory simulation of user database for simplicity

// TODO 1: Create a POST '/register' route that hashes a password and saves username/hashedPassword
// TODO 2: Create a POST '/login' route that checks password against registered hash
// TODO 3: Generate a JWT with 1 hour expiration on successful login and return it
// TODO 4: Handle mismatch passwords and non-existent usernames with status 400

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Auth server is running on port ${PORT}...`);
});
