# Day 8: Password Hashing & JWT Generation

## 📖 Key Concepts

1. **Authentication vs. Authorization**:
   - **Authentication (AuthN)**: Verifying *who* a user is (e.g., checking credentials at login).
   - **Authorization (AuthZ)**: Verifying *what* a user is allowed to do (e.g., access rights).
2. **Password Salting and Hashing**: Plaintext passwords must never be stored. We hash them using `bcryptjs`.
   - **Hash**: A one-way cryptographic function.
   - **Salt**: Random text prepended to the password before hashing to secure against pre-calculated lookup tables (rainbow tables).
3. **JSON Web Token (JWT)**: A stateless authentication token. Composed of:
   - **Header**: Contains hashing algorithm and token type.
   - **Payload**: Contains claims (user ID, username, expiration date).
   - **Signature**: Formed by encoding the header and payload with a secret key.

---

## 💻 Code Snippets

### User Registration Hashing & JWT Generation
`javascript
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Hashing Password during sign up
async function hashPassword(plainPassword) {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(plainPassword, salt);
  return hashedPassword;
}

// Checking credentials during login
async function verifyPassword(plainPassword, hashedPassword) {
  return await bcrypt.compare(plainPassword, hashedPassword);
}

// Creating JWT Token
function generateToken(user) {
  const payload = { id: user._id, email: user.email };
  const secretKey = 'your_super_secret';
  return jwt.sign(payload, secretKey, { expiresIn: '1h' });
}
`
