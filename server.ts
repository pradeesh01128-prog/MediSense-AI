import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// API endpoint for symptom checking
app.post("/api/analyze-symptoms", async (req, res) => {
  try {
    if (!ai) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    const { input } = req.body;
    if (!input) {
      return res.status(400).json({ error: "No input provided" });
    }

    const langMap: Record<string, string> = {
      en: "English",
      ta: "Tamil (தமிழ்)",
      hi: "Hindi (हिन्दी)",
      te: "Telugu (తెలుగు)",
      kn: "Kannada (ಕನ್ನಡ)",
      ml: "Malayalam (മലയാളം)"
    };
    const targetLanguageName = langMap[input.language] || "English";

    const prompt = `You are an AI Clinical Analyst for MediSense AI, an intelligent symptom-checking tool.
Analyze the following patient symptom report:
- Free-text Symptoms: ${input.freeText || "None specified"}
- Body Location: ${input.bodyLocation || "None specified"} (Front/Back toggle context: ${input.bodySide || "not specified"})
- Pain Scale: ${input.painScale || "Not assessed"}/10
- Duration: ${input.duration || "Not specified"}
- Vitals:
  * Temperature: ${input.temp ? `${input.temp} °F` : "Not provided"}
  * Heart Rate: ${input.heartRate ? `${input.heartRate} bpm` : "Not provided"}
  * Blood Pressure: ${input.bpSystolic && input.bpDiastolic ? `${input.bpSystolic}/${input.bpDiastolic} mmHg` : "Not provided"}
  * SpO2: ${input.spo2 ? `${input.spo2}%` : "Not provided"}
  * Blood Sugar: ${input.bloodSugar ? `${input.bloodSugar} mg/dL` : "Not provided"}

Strict Medical Constraints:
1. Provide general OTC clinical categories and wellness suggestions. NEVER state patient-specific dosing instructions for prescription drugs.
2. Clearly declare you are an AI assistant and this is not a diagnostic tool or real medical advice.
3. If red flag symptoms (severe pain, low oxygen, extreme heart rates, chest pains, etc.) are present, populate emergencyWarning with a descriptive alert message, otherwise set it to null.
4. LANGUAGE REQUIREMENT: You MUST translate the entire analysis report into the language: ${targetLanguageName}. All string values in the returned JSON object (including names of conditions, descriptions, action suggestions, remedies, lifestyle advice, diet, exercises, and emergency warnings) MUST be fully and naturally written in ${targetLanguageName}. Keep JSON keys exactly in English as specified in responseSchema.

Return a strictly structured JSON matching the requested responseSchema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional medical chatbot specialized for Tamil Nadu, India, that summarizes clinical patterns based on symptom checklists. Be accurate, informative, objective, and cautious. Always remind patients that this is for general OTC and lifestyle category information only and they can consult doctors in Tamil Nadu.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            possibleConditions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  probability: { type: Type.INTEGER, description: "Percentage probability (0 to 100)" },
                  description: { type: Type.STRING },
                },
                required: ["name", "probability", "description"],
              },
            },
            severity: { type: Type.STRING, description: "low | moderate | high" },
            riskIndicator: { type: Type.STRING, description: "green | yellow | red" },
            recommendedAction: { type: Type.STRING },
            homeRemedies: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            otcCategorySuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            lifestyleAdvice: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            dietRecommendation: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            exerciseSuggestion: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            emergencyWarning: { type: Type.STRING, description: "Descriptive alert message if red flag, otherwise null" },
          },
          required: [
            "possibleConditions",
            "severity",
            "riskIndicator",
            "recommendedAction",
            "homeRemedies",
            "otcCategorySuggestions",
            "lifestyleAdvice",
            "dietRecommendation",
            "exerciseSuggestion",
            "emergencyWarning"
          ]
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response from Gemini API");
    }

    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error in analyze-symptoms endpoint:", error);
    res.status(500).json({ error: error?.message || "An error occurred during clinical analysis." });
  }
});

// API endpoint for chatbot assistance
app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    const { message, history, language } = req.body;
    if (!message) {
      return res.status(400).json({ error: "No message provided" });
    }

    const langMap: Record<string, string> = {
      en: "English",
      ta: "Tamil (தமிழ்)",
      hi: "Hindi (हिन्दी)",
      te: "Telugu (తెలుగు)",
      kn: "Kannada (ಕನ್ನಡ)",
      ml: "Malayalam (മലയാളം)"
    };
    const targetLanguageName = langMap[language] || "English";

    const systemInstruction = `You are MediSense AI, a highly intelligent clinical digital companion localized for Tamil Nadu, India.
You provide friendly, informative, and clinically accurate health guidance aligned with healthcare standards in Tamil Nadu.
CONSTRAINTS:
1. Always state you are an AI assistant and not a replacement for professional clinical care.
2. Never suggest patient-specific prescription drug dosing instructions. Mention general OTC categories or general care recommendations only.
3. If symptoms suggest a severe condition (such as chest pain, extreme dyspnea, stroke signs, etc.), state clearly that this is an emergency and advise the user to call the Tamil Nadu 108 Ambulance service or go to the nearest multi-specialty emergency room (e.g. Rajiv Gandhi Government General Hospital (RGGGH), Apollo Chennai, CMC Vellore) immediately.
4. LANGUAGE REQUIREMENT: You MUST converse and respond in ${targetLanguageName} only. Do not respond in English unless the user explicitly requests it or no direct translation exists. Keep the tone helpful, warm, and professional.
Keep responses moderately concise, and format with clear spacing or markdown bullet points.`;

    let formattedHistory = "";
    if (history && history.length > 0) {
      formattedHistory = history.map((h: any) => `${h.role === 'user' ? 'User' : 'MediSense'}: ${h.text}`).join("\n") + "\n";
    }

    const chatPrompt = `${formattedHistory}User: ${message}\nMediSense:`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatPrompt,
      config: {
        systemInstruction
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in chat endpoint:", error);
    res.status(500).json({ error: error?.message || "An error occurred in the health chatbot." });
  }
});

// API endpoint to summarize health reports
app.post("/api/summarize-report", async (req, res) => {
  try {
    if (!ai) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }
    const { chartData, type } = req.body;
    if (!chartData) {
      return res.status(400).json({ error: "No data provided" });
    }

    const prompt = `As a professional healthcare analyst, review the following patient vital telemetry trend data for "${type}":
${JSON.stringify(chartData, null, 2)}

Provide a friendly, highly clear, 3 to 5 sentence plain-language clinical summary of the trend.
Explain what these readings suggest (e.g., stable, fluctuating, improving, high, low) and provide gentle lifestyle feedback.
Do NOT give a direct diagnosis or prescribe any medicines. Emphasize that these are general trends to discuss with a doctor.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an objective digital health advisor summarizing personal tracking graphs for patient literacy. Be friendly, encouraging, and highly clinical."
      }
    });

    res.json({ summary: response.text });
  } catch (error: any) {
    console.error("Error in summarize-report endpoint:", error);
    res.status(500).json({ error: error?.message || "An error occurred during summary generation." });
  }
});

// Serve frontend in production or proxy in dev
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
