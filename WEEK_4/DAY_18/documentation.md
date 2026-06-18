# Day 18: In-Memory Caching with Redis

## 📖 Key Concepts

1. **Redis**: REmote DIctionary Server. An open-source, in-memory key-value data structure store used as a database, cache, and message broker.
2. **Why Redis?**: Traditional databases (like MongoDB/PostgreSQL) write data to disk, causing high access latency. Redis stores all data in memory, achieving operations in sub-milliseconds.
3. **Cache-Aside Pattern**:
   - Check if data is in Redis cache.
   - **Cache Hit**: Return data immediately to the client.
   - **Cache Miss**: Query database, save output to Redis cache (with a TTL), and return to the client.
4. **Data Serialization**: Redis values are strings. Objects must be encoded using `JSON.stringify()` and decoded with `JSON.parse()`.

---

## 💻 Code Snippets

### Cache-Aside Implementation with Redis
`javascript
const express = require('express');
const redis = require('redis');

const app = express();
const client = redis.createClient({ url: 'redis://localhost:6379' });

client.connect().then(() => console.log('Redis connected'));

app.get('/products', async (req, res) => {
  const cacheKey = 'products:all';
  
  // 1. Check Redis Cache
  const cachedData = await client.get(cacheKey);
  if (cachedData) {
    return res.json({ source: 'cache', data: JSON.parse(cachedData) });
  }

  // 2. Cache Miss: Query Database (Simulation)
  const dbData = [{ id: 1, name: 'Laptop' }, { id: 2, name: 'Phone' }];
  
  // 3. Save to Redis Cache with TTL of 60 seconds
  await client.setEx(cacheKey, 60, JSON.stringify(dbData));
  
  res.json({ source: 'database', data: dbData });
});
`
