// Redis Caching live-coding template
const express = require('express');
const redis = require('redis');

const app = express();
app.use(express.json());

// Initialize Redis Client
const client = redis.createClient({ url: 'redis://127.0.0.1:6379' });

// TODO 1: Connect to Redis client inside an IIFE or start block
// TODO 2: Define GET route '/slow-data'
// TODO 3: Check cache key 'data:slow' in Redis. If exists, return JSON parsed data
// TODO 4: If miss, simulate database query latency using a 2-second Promise timeout
// TODO 5: Set cache key 'data:slow' with TTL of 30 seconds (client.setEx) and return response

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Redis Caching server is running on port ${PORT}...`);
});
