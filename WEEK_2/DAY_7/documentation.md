# Day 7: Mongoose CRUD & Relationships

## 📖 Key Concepts

1. **Mongoose Query Methods**:
   - `find()`: Retrieve multiple records (returns array).
   - `findOne()`: Retrieve the first matching record (returns object).
   - `findById(id)`: Retrieve a record by its auto-generated `_id`.
   - `findByIdAndUpdate(id, data, { new: true })`: Finds, updates, and returns the modified record.
   - `findByIdAndDelete(id)`: Finds and deletes the record.
2. **Relationships: Embedding (Nesting)**: Saving a document inside another document. Best for one-to-few relationships where child data is always requested with parent data.
3. **Relationships: Referencing (Linking)**: Storing the Object ID (`_id`) of another document. Best for one-to-many or many-to-many configurations.
4. **Mongoose Population**: Resolving referenced IDs in queries. Mongoose executes a secondary query behind the scenes to replace reference IDs with actual target documents.

---

## 💻 Code Snippets

### Referencing and Population
`javascript
const mongoose = require('mongoose');

const AuthorSchema = new mongoose.Schema({ name: String });
const Author = mongoose.model('Author', AuthorSchema);

const BookSchema = new mongoose.Schema({
  title: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Author' // Links to Author model
  }
});
const Book = mongoose.model('Book', BookSchema);

// Querying with Population
Book.find()
  .populate('author') // Replaces the author ID with the complete author document
  .then(books => console.log(books))
  .catch(err => console.error(err));
`
