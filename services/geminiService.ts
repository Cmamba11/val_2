
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const generateValentinePoem = async (): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Write a short, sweet, 2-line romantic poem for someone who just said 'Yes' to being a Valentine. Keep it cute and heartwarming.",
      config: {
        temperature: 0.9,
        topP: 0.95,
      }
    });

    return response.text || "You make my heart skip a beat, / My life with you is extra sweet.";
  } catch (error) {
    console.error("Error generating poem:", error);
    return "You make my heart skip a beat, / My life with you is extra sweet.";
  }
};
