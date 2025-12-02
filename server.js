import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// List of fallback LibreTranslate mirrors
const mirrors = [
  "https://libretranslate.de/translate",
  "https://translate.astian.org/translate",
  "https://translate.fortytwo.workers.dev/translate"
];

app.post("/translate", async (req, res) => {
  for (const url of mirrors) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      });

      const text = await response.text();

      // Attempt to parse as JSON
      try {
        const data = JSON.parse(text);
        if (data && data.translatedText) {
          return res.json(data); // ✅ Return the first successful translation
        }
      } catch (err) {
        console.warn(`⚠️ Non-JSON from ${url}`);
      }
    } catch (err) {
      console.warn(`❌ Failed at ${url}`);
    }
  }

  // If all fail
  res.status(500).json({ error: "All LibreTranslate servers failed. Try again later." });
});

app.listen(3000, () => console.log("✅ Local proxy running on http://localhost:3000"));