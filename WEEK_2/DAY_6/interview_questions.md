# Interview Questions: NoSQL & Mongoose (Day 6)

## ❓ Interview Questions & Answers

### 1. What is the difference between a Mongoose Schema and a Model?
**Answer:**
*   A **Schema** is the structural definition of a document (like a blueprint). It specifies the attributes, data types, default values, and validation checks.
*   A **Model** is a helper class compiled from the Schema. It acts as an active interface to query, insert, update, or delete documents in the MongoDB database collection (e.g., `User.find()`).

---

### 2. Why is NoSQL considered "schema-less," and why do we use Mongoose if it enforces schemas anyway?
**Answer:** MongoDB natively does not require documents in the same collection to share the same structure (hence "schema-less"). However, applications usually require data consistency. Mongoose operates at the application level to enforce a consistent logical structure, run schema validation, and cast data types before documents are saved to the raw, schema-less MongoDB engine.

---

### 3. How does Mongoose validate data before saving? Give examples of standard built-in validators.
**Answer:** Mongoose validates data synchronously when a model instance calls `.save()` or `create()`.
*   `required`: Boolean or function, requires a field to be populated.
*   `minlength` / `maxlength`: Sets string size boundaries.
*   `min` / `max`: Sets numeric values boundaries.
*   `enum`: Restricts values to a specific array of strings.
