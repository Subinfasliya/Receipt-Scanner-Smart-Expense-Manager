import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Missing VITE_GEMINI_API_KEY");
}

const ai = new GoogleGenAI({
  apiKey,
});

export const askGemini = async (prompt) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text?.trim() || "Sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Error:", error);

    if (error?.status === 429) {
      throw new Error(
        "AI service is temporarily unavailable because the API quota has been exceeded.",
      );
    }
    throw new Error("Unable to contact the AI service.");
  }
};
