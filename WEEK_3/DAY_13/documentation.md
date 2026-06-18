# Day 13: File Uploads & Multimodal AI

## 📖 Key Concepts

1. **Multer Middleware**: A Node.js middleware for handling `multipart/form-data`, primarily used for uploading files.
2. **Memory vs Disk Storage**:
   - **DiskStorage**: Saves uploaded files directly to the server's hard disk.
   - **MemoryStorage**: Keeps the file buffer inside RAM, allowing fast access to raw data without writing to disk.
3. **Multimodal Prompts**: Passing multiple data forms (e.g., text prompt + image file) to Gemini.
4. **Gemini Inline Data Format**: To pass image buffers directly, we must format the file as:
   ```json
   {
     "inlineData": {
       "data": "Base64_Encoded_String",
       "mimeType": "image/jpeg"
     }
   }
   ```

---

## 💻 Code Snippets

### Processing Image and Uploading to Gemini
`javascript
const express = require('express');
const multer = require('multer');
const { GoogleGenAI } = require('@google/genai');

const upload = multer({ storage: multer.memoryStorage() });
const ai = new GoogleGenAI();

app.post('/analyze', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).send('No file uploaded.');

  // Convert buffer to Base64
  const base64Image = req.file.buffer.toString('base64');
  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: req.file.mimetype
    }
  };

  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: ['Describe this image.', imagePart]
  });

  res.json({ description: response.text });
});
`
