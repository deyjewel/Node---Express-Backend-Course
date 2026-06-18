# Interview Questions: Mongoose Advanced CRUD (Day 7)

## ❓ Interview Questions & Answers

### 1. Contrast Referencing vs. Embedding documents in MongoDB. When should you use which?
**Answer:**
*   **Embedding (Nesting):** Storing child data directly inside the parent document (e.g., a user storing small preferences). Use this for "one-to-few" relationships, or when the data is read together and does not grow boundlessly.
*   **Referencing (Linking):** Storing the unique ID of the target document inside the parent (e.g., products pointing to an Author). Use this for "one-to-many" or "many-to-many" setups, or when documents change size dynamically, preventing parent documents from hitting MongoDB's 16MB limit.

---

### 2. How does `.populate()` work in Mongoose? Is it identical to a SQL JOIN?
**Answer:** No, it is not a SQL JOIN. SQL JOINs are executed directly inside the database engine as a single combined scan. In Mongoose, `.populate()` is a client-side execution helper: Mongoose runs the initial query to fetch parent records, extracts all referenced Object IDs, and executes a second `find` query against the referenced collection to link the objects in Node.js memory.

---

### 3. What is the role of `{ new: true }` in `findByIdAndUpdate()`?
**Answer:** By default, `findByIdAndUpdate()` returns the original document *before* updates were applied. Passing the options object `{ new: true }` instructs Mongoose to return the modified document instead.
