// Week 2 Project: Contact Manager API Starter Template
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/contact_manager';
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

// TODO 1: Define User and Contact Schemas
// TODO 2: Create a Database Connection using mongoose.connect
// TODO 3: Implement user authentication middleware (verify Bearer token)
// TODO 4: Implement registration POST '/users/register' with password hashing
// TODO 5: Implement login POST '/users/login' returning a signed JWT
// TODO 6: Implement protected GET '/contacts' (returning only the user's owned contacts)
// TODO 7: Implement protected POST '/contacts' (assigning owner as req.user.id)
// TODO 8: Implement protected PUT '/contacts/:id' and DELETE '/contacts/:id' checking owner matching

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Week 2 Contact Manager project listening on port ${PORT}...`);
});
