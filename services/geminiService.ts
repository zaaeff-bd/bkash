
import { GoogleGenAI } from "@google/genai";
import { SUPPORT_SYSTEM_PROMPT } from "../constants";

export const getGeminiResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: [{ text: string }] }[]) => {
  // Use the process.env.API_KEY string directly as per requirements
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SUPPORT_SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    // Directly access the .text property
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The bKash assistant is currently unavailable. Please proceed with your transaction manually.";
  }
};
