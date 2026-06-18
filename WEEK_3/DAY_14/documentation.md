# Day 14: Rate Limiting & Response Caching

## 📖 Key Concepts

1. **Rate Limiting**: Restricting the number of requests a user can make within a specific time window. Essential for protecting resources from Denial of Service (DoS) attacks, scraping, and managing API cost.
2. **`express-rate-limit`**: A standard Express middleware that automatically tracks IP request counts and returns HTTP status `429` (Too Many Requests) when limits are exceeded.
3. **Response Caching**: Storing expensive computation outputs (like AI generations or complex DB query results) in memory. Subsequent identical requests are served instantly from the cache.
4. **TTL (Time-to-Live)**: The duration for which cached data remains valid before expiring.

---

## 💻 Code Snippets

### Rate Limiting and In-Memory Caching
`javascript
const express = require('express');
const rateLimit = require('express-rate-limit');

const app = express();

// Configure Rate Limiter: Max 10 requests per minute
const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10,
  message: { error: 'Too many requests, please try again later.' }
});
app.use('/api/', apiLimiter);

// Simple In-Memory Cache implementation
const memoryCache = new Map();

app.get('/expensive-ai', (req, res) => {
  const query = req.query.q;
  if (!query) return res.status(400).send('Query required');

  // Check Cache
  if (memoryCache.has(query)) {
    console.log('Serving from cache!');
    return res.json({ result: memoryCache.get(query), cached: true });
  }

  // Simulate expensive computation
  const result = `AI response for ${query}`;
  
  // Save to Cache
  memoryCache.set(query, result);
  res.json({ result: result, cached: false });
});
`
