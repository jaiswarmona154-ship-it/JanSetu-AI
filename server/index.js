import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/analyze", async (req, res) => {
  try {
    const { problem, language } = req.body;

    if (!problem) {
      return res.status(400).json({
        error: "Problem is required",
      });
    }

    const selectedLanguage = language || "English";

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `
You are JanSetu AI, an AI platform for citizen development requests in India.

Analyze this citizen development request:

"${problem}"

Selected language:
${selectedLanguage}

Return exactly these 5 points:

1. Category:
Identify the main development category such as Water, Roads,
Healthcare, Education, Sanitation, Electricity or Public Transport.

2. Urgency:
Choose only Low, Medium, or High.

3. Short Summary:
Give a short summary of the citizen's problem.

4. Suggested Government Action:
Recommend practical actions that the relevant Indian government
department, municipality, or local authority could take.

5. Priority Score:
Give a score from 0 to 100 based on urgency, public impact,
and infrastructure importance.

IMPORTANT:
Respond ONLY in ${selectedLanguage}.
Do not respond in English unless the selected language is English.

Keep the response concise and practical.
      `,
    });

    res.json({
      analysis: response.text,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "AI analysis failed",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`JanSetu AI backend running on port ${PORT}`);
});