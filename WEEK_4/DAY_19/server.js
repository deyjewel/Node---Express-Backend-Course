// Bull queues live-coding template
const express = require('express');
const Queue = require('bull');

const app = express();
app.use(express.json());

// TODO 1: Create a Bull Queue named 'emailQueue' pointing to Redis
// TODO 2: Define POST '/send-newsletter' route, pushing a job containing { email, body } to emailQueue
// TODO 3: Write queue processor 'emailQueue.process' simulating sending an email with 3-second delay
// TODO 4: Add event listeners for 'completed' and 'failed' to log job execution status

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Bull Queue server is running on port ${PORT}...`);
});
