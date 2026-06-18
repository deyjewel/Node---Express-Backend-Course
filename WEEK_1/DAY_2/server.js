// Express Routing & Req/Res live-coding template
const express = require('express');
const app = express();

// TODO 1: Mount the JSON body parsing middleware (express.json)
// TODO 2: Define GET route '/' returning a simple welcome text
// TODO 3: Define GET route '/products/:sku' to capture sku in req.params
// TODO 4: Define GET route '/filter' to capture category and price query parameters
// TODO 5: Define POST route '/register' to accept username & email, returning 201 status with the received data

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Express server is waiting for live coding on port ${PORT}...`);
});
