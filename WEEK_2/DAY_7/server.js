// Mongoose CRUD & Population live-coding template
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// TODO 1: Define Author schema (name, country) and model
// TODO 2: Define Course schema (title, author: ObjectId ref Author) and model
// TODO 3: Implement POST '/authors' to register courses authors
// TODO 4: Implement POST '/courses' to create a course linked to an author
// TODO 5: Implement GET '/courses' which populates the course author details

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mongoose relationships server is running on port ${PORT}...`);
});
