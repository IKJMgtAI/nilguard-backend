const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// ✅ Use Railway's assigned port, fallback to 3001 for local testing
const PORT = process.env.PORT || 3001;

app.get("/", (req, res) => {
  res.send("NILGuard backend is live.");
});

// Placeholder for /analyze endpoint (add your OpenAI logic later)
app.post("/analyze", async (req, res) => {
  res.json({ message: "Contract analysis endpoint coming soon." });
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
