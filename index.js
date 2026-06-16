const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();

app.use(express.json());

async function askAI(prompt) {
  const response = await fetch(`${process.env.OLLAMA_URL}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.MODEL_NAME,
      prompt: prompt,
      stream: false
    })
  });
  const data = await response.json();
  return data.response;
}

// Summarize
app.post('/summarize', async (req, res) => {
  try {
    const { text, sentences = 3, language = 'english' } = req.body;
    if (!text) return res.status(400).json({ error: 'Please provide text' });

    const prompt = `Summarize the following text in exactly ${sentences} sentences in ${language}.
Return ONLY the summary, nothing else.

Text: ${text}`;

    const summary = await askAI(prompt);
    res.json({
      success: true,
      original_length: text.length,
      language,
      sentences,
      summary: summary.trim()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sentiment
app.post('/sentiment', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Please provide text' });

    const prompt = `Analyze the sentiment of this text. Reply with ONLY one word: positive, negative, or neutral.

Text: ${text}`;

    const sentiment = await askAI(prompt);
    res.json({
      success: true,
      sentiment: sentiment.trim().toLowerCase()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/', (req, res) => {
  res.json({
    status: 'Text Summarizer API is running! 🚀',
    endpoints: {
      'POST /summarize': 'Summarize text (params: text, sentences, language)',
      'POST /sentiment': 'Analyze sentiment (params: text)'
    }
  });
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});