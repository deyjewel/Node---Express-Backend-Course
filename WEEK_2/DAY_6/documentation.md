# Day 6: Intro to NoSQL & Mongoose Basics

## 📖 Key Concepts

1. **Relational vs. NoSQL**: Relational databases (SQL) organize data into structured tables with rigid schemas and foreign key relationships. NoSQL databases (like MongoDB) store data as flexible JSON-like documents grouped into collections, enabling high scalability and schema flexibility.
2. **MongoDB Hierarchy**:
   - **Database**: The physical container for collections.
   - **Collection**: A grouping of MongoDB documents (equivalent to a SQL table, but without forced constraints).
   - **Document**: A single record in a collection, represented as key-value pairs in BSON (Binary JSON) format.
3. **Mongoose**: An Object Data Modeling (ODM) library for MongoDB and Node.js. It provides schema validation, business logic hooks, and query helpers.
4. **Schemas and Models**:
   - **Schema**: Defines the structure of the document, default values, validators, etc.
   - **Model**: A constructor compiled from the Schema. Instances of models represent documents which can be saved to the database.

---

## 💻 Code Snippets

### Database Connection and Schema Definition
`javascript
const mongoose = require('mongoose');

// Database Connection
mongoose.connect('mongodb://localhost:27017/my_database')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Connection error', err));

// Schema definition
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compile Model
const User = mongoose.model('User', UserSchema);
`
