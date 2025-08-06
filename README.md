# NILGuard Backend

Backend API for NILGuard's Smart Contract Analyzer MVP.

## Features

- Upload and analyze NIL contracts
- GPT-4 driven risk scoring and red flag analysis
- Express + OpenAI integration
- Supports file uploads with Multer

## Endpoints

- `GET /` - Health check
- `POST /analyze` - Upload contract and receive analysis

## Setup

1. Clone the repo
2. Run `npm install`
3. Create a `.env` file and add your OpenAI key:

```bash
OPENAI_API_KEY=your-openai-api-key
```

4. Start the server:

```bash
node server.js
```

## Folder Structure

- `server.js` – main app
- `utils/gptAnalysis.js` – OpenAI integration

---

Made with 🧠 by IKJ Enterprises
