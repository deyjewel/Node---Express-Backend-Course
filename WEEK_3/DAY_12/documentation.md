# Day 12: Prompt Engineering & Structured JSON Outputs

## 📖 Key Concepts

1. **Prompt Engineering**: The practice of structuring and phrasing the input prompt to get the highest quality, most accurate response from an LLM.
2. **System Instructions**: Global instructions given to the model that dictate its persona, constraints, and behavioral patterns throughout the execution.
3. **Structured Outputs**: Directing the LLM to output data strictly inside a JSON format, facilitating easy backend parsing.
4. **JSON Schema Enforcement**: Passing schema parameters to the API request to guarantee output structure.

---

## 💻 Code Snippets

### Generating Structured JSON Output
`javascript
const { GoogleGenAI, Type } = require('@google/genai');
const ai = new GoogleGenAI();

async function getStructuredData() {
  const schema = {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            answer: { type: Type.STRING }
          },
          required: ['question', 'answer']
        }
      }
    },
    required: ['items']
  };

  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: 'Generate 3 basic trivia questions about JavaScript.',
    config: {
      systemInstruction: 'You are a quiz master. Output JSON strictly matching the schema.',
      responseMimeType: 'application/json',
      responseSchema: schema
    }
  });

  const parsedData = JSON.parse(response.text);
  console.log(parsedData);
}
getStructuredData();
`
