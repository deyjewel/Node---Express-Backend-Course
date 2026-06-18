# Interview Questions: Redis Caching (Day 18)

## ❓ Interview Questions & Answers

### 1. What is Redis and why is it faster than databases like MongoDB or MySQL?
**Answer:** Redis is an in-memory key-value store. It is extremely fast because it stores all data in RAM, avoiding disk read/write cycles. Additionally, it uses optimized C-based data structures (hashes, sorted sets, lists) that enable constant-time $mathcal{O}(1)$ or logarithmic $mathcal{O}(log N)$ lookups.

---

### 2. Describe the Cache-Aside architecture pattern.
**Answer:** The application first intercepts requests by checking the cache for the requested key. If the key exists (**Cache Hit**), the cached data is returned to the client. If not (**Cache Miss**), the application fetches the data from the primary database, stores it in the cache for future queries (typically setting a TTL expiration), and then returns it to the client.

---

### 3. What is Cache Invalidation, and why is it difficult?
**Answer:** Cache Invalidation is the process of deleting or updating cached data when the source database data changes. If not done, the cache contains stale (incorrect) data. It is challenging because it requires coordinate writes: whenever a database write occurs, the application must immediately delete or update the corresponding cache key.
