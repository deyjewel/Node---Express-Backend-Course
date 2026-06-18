# Day 9: Protected Routes & Authorization Middleware

## 📖 Key Concepts

1. **Authorization Headers**: Clients send the JWT token in request headers using the standard Bearer schema:
   `http
   Authorization: Bearer <your_jwt_token_here>
   `
2. **Custom Auth Middleware**: An Express middleware that intercept incoming requests to:
   - Extract the Authorization header.
   - Verify the signature of the token using the secret key.
   - Decode the payload and append the user information directly to the `req` object (e.g., `req.user = decoded`).
   - Call `next()` to yield control, or return an error code if the token is invalid or missing.
3. **Route Protection**: Mounting the auth middleware on specific routes, preventing access by unauthorized requests.

---

## 💻 Code Snippets

### JWT Authentication Middleware
`javascript
const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, 'your_jwt_secret');
    req.user = decoded; // Attach user payload to request
    next(); // Pass control
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
}

// Protected Route Example
app.get('/dashboard', requireAuth, (req, res) => {
  res.json({ message: `Welcome user ${req.user.id}!` });
});
`
