# Day 11: Intro to Gen AI & Gemini API Integration

## 📖 Key Concepts

1. **Generative AI & LLMs**: Generative Artificial Intelligence focuses on creating new content (text, code, images). Large Language Models (LLMs) are deep learning models trained on massive text datasets to predict the next word or token.
2. **Google Gemini API**: Google's family of multimodal generative AI models. We use the `@google/generative-ai` SDK to interact with it.
3. **Environment Setup**: Securing the API key. The API key should be loaded via environment variables (`process.env.GEMINI_API_KEY`) to keep it private.
4. **Content Generation Lifecycle**:
   - Initialize GoogleGenAI client.
   - Select the target model (e.g. `gemini-1.5-flash` for speed or `gemini-1.5-pro` for complex reasoning).
   - Invoke `generateContent(prompt)` asynchronously.
   - Extract text response using `response.text()`.

---

## 💻 Code Snippets

### Basic Gemini API Request
`javascript
const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function askGemini(promptText) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: promptText
    });
    console.log(response.text);
  } catch (error) {
    console.error('Gemini API Error:', error);
  }
}
`
