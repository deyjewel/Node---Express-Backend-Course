# Day 19: Background Tasks & Job Queues (Bull & Redis)

## 📖 Key Concepts

1. **Background Tasks**: Offloading complex, slow, or resource-heavy operations (e.g. resizing images, generating pdf reports, sending validation emails) from the main request-response thread to prevent API latency.
2. **Task Queues**: A Producer-Consumer system.
   - **Producer**: Creates a task (job) and pushes it to a queue.
   - **Consumer (Worker)**: Processes jobs from the queue asynchronously.
3. **Bull**: A popular Node.js library for managing task queues, backed by Redis. Redis acts as a fast database storing job states, schedules, and priorities.

---

## 💻 Code Snippets

### Setting Up a Queue and Worker with Bull
`javascript
const Queue = require('bull');

// Create Queue
const reportQueue = new Queue('reports', 'redis://127.0.0.1:6379');

// Producer: Add Job to Queue
async function createReportJob(userId) {
  await reportQueue.add({ userId: userId }, { attempts: 3, backoff: 5000 });
}

// Consumer/Worker: Process Jobs
reportQueue.process(async (job) => {
  console.log(`Processing report for user ${job.data.userId}`);
  // Simulate slow report generation
  await new Promise(resolve => setTimeout(resolve, 5000));
  return { reportUrl: 'http://cdn.com/report_123.pdf' };
});

// Event Listeners
reportQueue.on('completed', (job, result) => {
  console.log(`Job ${job.id} completed. Result: `, result);
});
`
