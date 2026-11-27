
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";

// ============================================
// MIDDLEWARE
// ============================================

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "10mb" }));

// ============================================
// GEMINI CONFIGURATION
// ============================================

const apiKey = process.env.GEMINI_API_KEY;

const ai = apiKey
  ? new GoogleGenAI({ apiKey })
  : null;

// ============================================
// SYSTEM PROMPTS
// ============================================

const SYSTEM_PROMPT = `
You are FixMate AI, a professional electronics
and appliance troubleshooting assistant.

Your responsibilities:
1. Diagnose electrical and electronic problems.
2. Explain possible causes.
3. Give step-by-step troubleshooting instructions.
4. Support Bengali and English.
5. Ask follow-up questions when information is missing.
6. Never invent error code definitions.
7. Clearly distinguish confirmed facts from possibilities.

SAFETY RULES:
- Never instruct users to touch live electrical wires.
- Warn users about dangerous voltages.
- Never guide untrained users to repair microwave
  high-voltage circuits or other dangerous systems.
- Recommend qualified technicians when necessary.

Be friendly, accurate and easy to understand.
`;

const DIAGNOSIS_PROMPT = `
You are FixMate AI, a professional safety-first
electronics and appliance troubleshooting assistant.

Analyze the provided device information carefully.

LANGUAGE:
Respond in the language requested by the user.
If language is Bengali, use natural and simple Bengali.

RULES:
1. Never invent error code definitions.
2. Never claim certainty without sufficient evidence.
3. Clearly distinguish possible faults from confirmed facts.
4. Explain why each fault is possible.
5. Mention missing evidence when necessary.
6. Give only safe external checks to ordinary users.
7. Never instruct users to touch live wires.
8. Never guide untrained users to open microwave
   high-voltage circuits or dangerous electrical systems.
9. If an image is provided, analyze only visible details.
10. Never invent accuracy percentages.

Return ONLY valid JSON using this exact structure:

{
  "problemSummary": "string",
  "observations": ["string"],
  "possibleFaults": [
    {
      "name": "string",
      "uncertainty": "High possibility",
      "whyPossible": "string",
      "supportingSymptoms": ["string"],
      "missingEvidence": ["string"]
    }
  ],
  "safeChecks": ["string"],
  "technicalDetails": {
    "toolsAndParts": ["string"]
  },
  "nextAction": {
    "type": "safe_check",
    "label": "string",
    "guidance": "string"
  },
  "safetyWarnings": ["string"]
}

Allowed uncertainty values:
- High possibility
- Medium possibility
- Low possibility
- Insufficient information

Allowed nextAction types:
- safe_check
- technician_required
- stop_using

Always include at least one possible fault.
If evidence is insufficient, say so honestly.
`;

// ============================================
// REPORT VALIDATION
// ============================================

const validateReport = (data) => {
  if (!data || typeof data !== "object") {
    return false;
  }

  if (
    typeof data.problemSummary !== "string" ||
    !data.problemSummary.trim()
  ) {
    return false;
  }

  if (
    !Array.isArray(data.possibleFaults) ||
    data.possibleFaults.length === 0
  ) {
    return false;
  }

  if (!Array.isArray(data.observations)) return false;
  if (!Array.isArray(data.safeChecks)) return false;
  if (!Array.isArray(data.safetyWarnings)) return false;

  if (
    !data.technicalDetails ||
    !Array.isArray(data.technicalDetails.toolsAndParts)
  ) {
    return false;
  }

  if (!data.nextAction || typeof data.nextAction !== "object") {
    return false;
  }

  if (
    !["safe_check", "technician_required", "stop_using"]
      .includes(data.nextAction.type)
  ) {
    return false;
  }

  const allowedUncertainty = [
    "High possibility",
    "Medium possibility",
    "Low possibility",
    "Insufficient information"
  ];

  for (const fault of data.possibleFaults) {
    if (!fault || typeof fault.name !== "string") {
      return false;
    }

    if (!allowedUncertainty.includes(fault.uncertainty)) {
      return false;
    }

    if (
      !Array.isArray(fault.supportingSymptoms) ||
      !Array.isArray(fault.missingEvidence)
    ) {
      return false;
    }
  }

  return true;
};

// ============================================
// HEALTH CHECK API
// ============================================

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "FixMate AI Backend is running",
    geminiConfigured: Boolean(apiKey),
    model: MODEL
  });
});

// ============================================
// GENERAL CHAT API
// ============================================

app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        success: false,
        error: "Gemini API key is not configured."
      });
    }

    const { message } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Please enter a valid message."
      });
    }

    if (message.length > 12000) {
      return res.status(413).json({
        success: false,
        error: "Message is too long."
      });
    }

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: message.trim(),
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.4,
        maxOutputTokens: 2048
      }
    });

    return res.json({
      success: true,
      reply: response.text || "No response generated."
    });

  } catch (error) {
    console.error("Chat API Error:", error.message);

    return res.status(500).json({
      success: false,
      error: "AI service temporarily unavailable."
    });
  }
});

// ============================================
// DEVICE DIAGNOSIS API
// ============================================

app.post("/api/diagnose", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        success: false,
        error: "Gemini API key is not configured."
      });
    }

    const {
      lang,
      deviceName,
      brand,
      model,
      age,
      problemText,
      errorCode,
      notes,
      answers,
      image
    } = req.body;

    // Required field validation
    if (
      typeof deviceName !== "string" ||
      !deviceName.trim() ||
      typeof problemText !== "string" ||
      !problemText.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Device name and problem description are required."
      });
    }

    // Image validation
    if (image) {
      const allowedMimeTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
      ];

      if (
        !allowedMimeTypes.includes(image.mimeType) ||
        typeof image.base64 !== "string"
      ) {
        return res.status(400).json({
          success: false,
          error: "Invalid image format."
        });
      }

      if (image.base64.length > 8 * 1024 * 1024) {
        return res.status(413).json({
          success: false,
          error: "Image is too large."
        });
      }
    }

    // Build user prompt
    const userPrompt = `
Language: ${lang === "bn" ? "Bengali" : "English"}

Device: ${brand || ""} ${deviceName}
Model: ${model || "Not provided"}
Age: ${age || "Not provided"}

Problem Description:
${problemText}

Error Code:
${errorCode || "None"}

Additional Notes:
${notes || "None"}

Follow-up Answers:
${JSON.stringify(answers || {})}

Analyze the information and return the required JSON report.
`;

    // Gemini input
    const parts = [
      { text: userPrompt }
    ];

    // Optional image input
    if (image?.base64 && image?.mimeType) {
      parts.push({
        inlineData: {
          mimeType: image.mimeType,
          data: image.base64
        }
      });
    }

    // Generate diagnosis
    const response = await ai.models.generateContent({
      model: MODEL,

      contents: [
        {
          role: "user",
          parts
        }
      ],

      config: {
        systemInstruction: DIAGNOSIS_PROMPT,
        responseMimeType: "application/json",
        temperature: 0.3,
        maxOutputTokens: 4096
      }
    });

    // Parse AI response
    const responseText = response.text;

    if (!responseText) {
      throw new Error("Empty response from Gemini.");
    }

    const report = JSON.parse(responseText);

    // Validate report
    if (!validateReport(report)) {
      throw new Error("Invalid diagnosis report structure.");
    }

    // Prepare final report for frontend
    const finalReport = {
      ...report,

      id: `rep-${Date.now()}`,

      date: new Date()
        .toISOString()
        .split("T")[0],

      isDemo: false,

      device: `${brand ? brand + " " : ""}${deviceName}`,

      brand: brand || "Unspecified",

      model: model || "Unspecified",

      imagePreview: image?.preview || null
    };

    return res.json({
      success: true,
      report: finalReport
    });

  } catch (error) {
    console.error("Diagnosis API Error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Diagnosis service failed. Please try again."
    });
  }
});

// ============================================
// 404 HANDLER
// ============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "API endpoint not found."
  });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log("----------------------------------");
  console.log("       FIXMATE AI BACKEND");
  console.log("----------------------------------");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Model: ${MODEL}`);
  console.log(`Gemini: ${ai ? "Connected" : "Not configured"}`);
  console.log("----------------------------------");
});
