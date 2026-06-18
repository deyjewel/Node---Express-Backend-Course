# Day 4: File-Based REST API (CRUD operations)

## 📖 Key Concepts

1. **REST API Principles**: REpresentational State Transfer. Organizes system resources under uniform endpoints, utilizing standard HTTP verbs:
   - `GET /books`: Read list of books.
   - `GET /books/:id`: Read specific book.
   - `POST /books`: Create a book.
   - `PUT /books/:id`: Update book details (replace entire object).
   - `PATCH /books/:id`: Partial update of book details.
   - `DELETE /books/:id`: Delete a book.
2. **`fs/promises` Module**: Promisified File System methods. Enables using `async/await` syntax for reading and writing files instead of raw callbacks.
3. **Data Serialization**: Reading JSON strings from files via `JSON.parse` and writing objects back as JSON string using `JSON.stringify`.

---

## 💻 Code Snippets

### File-Based JSON Read and Write
```javascript
const fs = require('fs').promises;
const path = require('path');

const FILE_PATH = path.join(__dirname, 'db.json');

async function readData() {
  try {
    const data = await fs.readFile(FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    return [];
  }
}

async function writeData(data) {
  await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2), 'utf8');
}
```
