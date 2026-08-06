import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/consult", async (req, res) => {
    try {
      const { infrastructure, userQuery } = req.body;
      
      if (!infrastructure) {
        return res.status(400).json({ error: "Infrastructure/IT data is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `You are an elite Enterprise HCM consultant working for VIVA Services.
Analyze the following Human Capital Management (HCM), PeopleSoft, or IT HR infrastructure information provided by a client and give a professional, strategic assessment.

Client Query/Goal:
${userQuery || "General HCM/PeopleSoft infrastructure assessment and optimization."}

Client IT/HCM Data:
${infrastructure}

Please provide a concise, clear executive summary followed by a maximum of 3 highly actionable bullet points for architecture optimization and risk assessment. Keep the output brief, readable, and avoid overwhelming the user with too much information. Focus on modernizing legacy systems, PeopleTools, reporting analytics, and cloud scalability where appropriate. Output the response in Markdown format.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error("Error generating consulting report:", error);
      res.status(500).json({ error: error.message || "Failed to generate consulting report." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
