const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('NILGuard Backend is Live!');
});

app.post('/analyze', (req, res) => {
  const { contractText } = req.body;

  if (!contractText) {
    return res.status(400).json({ error: 'Contract text is required.' });
  }

  // Placeholder logic (replace with GPT/OpenAI logic later)
  const fakeRiskScore = Math.floor(Math.random() * 100);
  const redFlags = ["Termination clause missing", "No mention of compensation"];

  res.json({
    summary: `This is a basic summary of your contract.`,
    riskScore: fakeRiskScore,
    redFlags,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});