// File-Based CRUD REST API live-coding template
const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(express.json());

const FILE_PATH = path.join(__dirname, 'books.json');

// Helper to read/write books
async function getBooks() {
  try {
    const data = await fs.readFile(FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

async function saveBooks(books) {
  await fs.writeFile(FILE_PATH, JSON.stringify(books, null, 2));
}

// TODO 1: Define GET '/books' - Return all books
// TODO 2: Define GET '/books/:id' - Find and return specific book by ID
// TODO 3: Define POST '/books' - Add a new book (generate simple incremental ID)
// TODO 4: Define PUT '/books/:id' - Replace book details entirely
// TODO 5: Define DELETE '/books/:id' - Delete book by ID

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`REST CRUD server is waiting for live coding on port ${PORT}...`);
});
