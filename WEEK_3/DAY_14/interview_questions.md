# Interview Questions: Rate Limiting & Caching (Day 14)

## ❓ Interview Questions & Answers

### 1. What is rate limiting, and what HTTP status code is used when a rate limit is exceeded?
**Answer:** Rate limiting is a security technique used to control the rate of incoming requests from clients. It helps prevent abuse, spamming, brute-force logins, and server overloads. When a rate limit is exceeded, the server responds with HTTP status code **`429 Too Many Requests`**.

---

### 2. What are the limitations of storing API cache values in a local memory object (e.g., `Map`) in production?
**Answer:**
1.  **RAM Consumption:** The cache size grows infinitely unless expiration (eviction) logic is manually programmed, risking out-of-memory crashes.
2.  **Process Isolation:** Cache is cleared when the Node.js process restarts.
3.  **Horizontal Scaling:** If you run multiple instances of your server behind a load balancer, each server has its own isolated memory cache, leading to data inconsistency. An external cache (like Redis) resolves this.

---

### 3. What is Time-To-Live (TTL) and why is it important in caching?
**Answer:** Time-To-Live is the duration (in seconds or milliseconds) before a cached record expires. It is crucial because it ensures that clients do not receive stale data permanently, allowing the cache to periodically refresh with fresh database/API data.
