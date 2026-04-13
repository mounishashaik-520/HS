
import { GoogleGenAI, Type } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAi() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI features will be disabled.");
      return null;
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export async function generateStartupSummary(startup: any) {
  try {
    const ai = getAi();
    if (!ai) return null;
    
    const name = startup.name || "this startup";
    const pitch = startup.pitch || startup.pitch_text || startup.description || "a startup in Hyderabad";
    const sector = startup.sector || "Ecosystem";
    const description = startup.description || startup.pitch || "";

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a concise, professional 2-sentence AI summary for a Hyderabad-based startup called "${name}". 
      Pitch: ${pitch}. 
      Sector: ${sector}. 
      Description: ${description}.
      Focus on their unique value proposition in the Hyderabad ecosystem.`,
      config: {
        systemInstruction: "You are an expert startup analyst specializing in the Hyderabad ecosystem. Keep summaries punchy and insightful. Do not use markdown formatting like bold or italics.",
      }
    });
    return response.text?.trim() || "AI summary currently unavailable.";
  } catch (err) {
    console.error("Gemini Error:", err);
    return "AI summary currently unavailable due to an error. Please check your API key.";
  }
}

export async function fetchLatestNews() {
  try {
    const ai = getAi();
    if (!ai) return null;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "What are the top 5 latest news headlines about the Hyderabad startup ecosystem from the last 30 days? Include funding news, policy changes, and major milestones.",
      config: {
        tools: [{ googleSearch: {} }],
        toolConfig: { includeServerSideToolInvocations: true },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              headline: { type: Type.STRING },
              summary: { type: Type.STRING },
              category: { type: Type.STRING, enum: ["Funding", "Milestone", "Policy", "Expansion", "Ecosystem"] },
              source: { type: Type.STRING },
              date: { type: Type.STRING },
              readTime: { type: Type.NUMBER },
              content: { type: Type.STRING, description: "Full detailed content of the news article" },
              linkedin: { type: Type.STRING, description: "LinkedIn URL of the company or person mentioned in the news" }
            },
            required: ["id", "headline", "summary", "category", "source", "date", "readTime", "content", "linkedin"]
          }
        }
      }
    });
    
    const text = response.text?.trim();
    if (text) {
      return JSON.parse(text);
    }
    return null;
  } catch (err) {
    console.error("Gemini News Error:", err);
    return null;
  }
}
