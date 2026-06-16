<div align="center">

# 🤖 AI Text Summarizer

**A fully local AI-powered API that summarizes text and analyzes sentiment — no cloud, no cost, no limits.**

Built with **Llama 3.1 · Node.js · Python · Streamlit**

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-1.x-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-Llama%203.1-black?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

[Demo](#-demo) · [Features](#-features) · [Installation](#-installation) · [API Reference](#-api-reference) · [Roadmap](#-roadmap)

</div>

---

## 📌 Overview

AI Text Summarizer is a **locally-hosted AI API** that runs the Llama 3.1 model entirely on your machine via Ollama. It exposes a clean REST API through Node.js + Express and a web interface built with Streamlit — all without sending a single byte of your data to external services.

Expose it publicly in seconds using ngrok and you have a fully functional, production-style AI API running from your own hardware.

---

## ✨ Features

- **Text Summarization** — Summarize any text with full control over sentence count (1–10) and output language
- **Multi-language Output** — Get summaries in English, Arabic, French, Spanish, or any language Llama supports
- **Sentiment Analysis** — Classify any text as Positive, Negative, or Neutral instantly
- **REST API** — Clean JSON endpoints ready for integration with any frontend or service
- **Streamlit UI** — A clean, interactive web interface for non-technical users
- **100% Local** — Llama 3.1 runs on your GPU via Ollama. No API keys, no rate limits, no data leaks
- **Public URL via ngrok** — Share your local API with the world using a single command

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| AI Model | Llama 3.1 (8B) | Text generation, summarization, sentiment |
| Model Runtime | Ollama | Local LLM serving |
| API Server | Node.js + Express | REST API layer |
| Web UI | Python + Streamlit | Interactive frontend |
| Tunnel | ngrok | Expose local API publicly |

---

## 📁 Folder Structure

```
ai-text-summarizer/
│
├── index.js          # Express API server (summarize + sentiment endpoints)
├── package.json      # Node.js dependencies
├── .env              # Environment variables (Ollama URL + model name)
│
├── app.py            # Streamlit web interface
│
├── demo/
│   └── demo.mp4      # Project demo video
│
└── .gitignore
```

---

## ⚙️ Installation

### Prerequisites

- [Node.js 18+](https://nodejs.org)
- [Python 3.10+](https://python.org)
- [Ollama](https://ollama.com) installed on your machine
- [ngrok](https://ngrok.com) (optional — for public URL)

### 1. Clone the repository

```bash
git clone https://github.com/ahmedayman2825/ai-text-summarizer.git
cd ai-text-summarizer
```

### 2. Pull the AI model

```bash
ollama pull llama3.1
```

> First-time download is ~5GB. Requires a GPU with at least 6GB VRAM for best performance.

### 3. Install Node.js dependencies

```bash
npm install
```

### 4. Set up Python environment

```bash
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install streamlit requests
```

### 5. Configure environment variables

Create a `.env` file in the root directory:

```env
OLLAMA_URL=http://localhost:11434
MODEL_NAME=llama3.1
```

---

## 🚀 Usage

You need **3 terminals** running simultaneously:

**Terminal 1 — Start the API server:**
```bash
node index.js
# ✅ Server running on http://localhost:3000
```

**Terminal 2 — Expose publicly with ngrok (optional):**
```bash
ngrok http 3000
# Copy the Forwarding URL and update API_URL in app.py
```

**Terminal 3 — Launch the web UI:**
```bash
streamlit run app.py
```

Then open your browser at `http://localhost:8501`

---

## 📡 API Reference

### `GET /`
Health check — returns API status and available endpoints.

---

### `POST /summarize`

Summarize a block of text.

**Request body:**
```json
{
  "text": "Your long text goes here...",
  "sentences": 3,
  "language": "english"
}
```

| Field | Type | Default | Description |
|---|---|---|---|
| `text` | string | required | Text to summarize |
| `sentences` | integer | 3 | Number of sentences in output |
| `language` | string | `"english"` | Output language |

**Response:**
```json
{
  "success": true,
  "original_length": 512,
  "language": "english",
  "sentences": 3,
  "summary": "AI is transforming industries worldwide..."
}
```

---

### `POST /sentiment`

Analyze the sentiment of a text.

**Request body:**
```json
{
  "text": "I love this product, it works perfectly!"
}
```

**Response:**
```json
{
  "success": true,
  "sentiment": "positive"
}
```

Possible values: `positive` · `negative` · `neutral`

---

## 🎥 Demo

A full demo video is available in the [`/demo`](./demo) folder.

---

## 🔭 Roadmap

- [ ] Support PDF and `.txt` file upload for summarization
- [ ] Add keyword extraction endpoint
- [ ] Docker support for one-command setup
- [ ] Swap Llama 3.1 for any Ollama-supported model via config
- [ ] Authentication layer for public API deployments
- [ ] Deploy UI to Streamlit Cloud

---

## 👤 Author

 **Ahmed Ayman**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/eng-ahmed-ayman/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/ahmedayman2825)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
