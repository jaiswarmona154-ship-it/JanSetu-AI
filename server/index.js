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

Citizen request:
"${problem}"

Selected output language:
${selectedLanguage}

IMPORTANT LANGUAGE RULES:

The citizen's problem may be written in Hindi, Marathi, English, or a mixture of languages.

First understand the actual meaning of the citizen's problem.
Do NOT treat the citizen's language as English just because the text contains Roman Hindi.

The selected language controls ONLY the language of your final answer.

If selected language is Hindi:
- Respond completely in Hindi (Devanagari script).
- Understand Hindi written in Roman/English letters too.
- Example: "Hamare gaon mein peene ka paani nahi aa raha hai"
  means "हमारे गांव में पीने का पानी नहीं आ रहा है।"

If selected language is Marathi:
- Respond completely in Marathi (Devanagari script).
- Understand Marathi written in Roman/English letters too.

If selected language is English:
- Respond completely in English.

Never change the selected output language.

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