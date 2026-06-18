# Interview Questions: Multer & Multimodal AI (Day 13)

## ❓ Interview Questions & Answers

### 1. When would you prefer Multer's MemoryStorage over DiskStorage?
**Answer:** Use **MemoryStorage** if you plan to process the file instantly (e.g., uploading it to cloud services like AWS S3, or passing it directly to an API like Gemini) without needing a permanent local copy. This saves server disk space and simplifies clean-up, as the buffer is automatically garbage-collected when the request ends.

---

### 2. What is a multimodal LLM?
**Answer:** A multimodal model is an AI model that can process and understand information from multiple modalities/types of media (such as text, images, video, and audio) concurrently, enabling it to answer questions about diagrams, audio clips, or photos.

---

### 3. What security measures should be taken when allowing file uploads?
**Answer:**
1.  **File Size Limits:** Restrict the maximum file size to prevent Denial of Service (DoS) attacks.
2.  **MIME Type Filtering:** Validate file extensions and headers (e.g., only allow images) to prevent users from uploading executable scripts or malware.
3.  **Sanitization:** Avoid using client-supplied file names directly to prevent path traversal vulnerability.
