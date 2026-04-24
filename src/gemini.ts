import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || "";
export const ai = new GoogleGenAI({ apiKey });

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export async function askGemini(prompt: string, history: Message[] = [], language: 'en' | 'hi' = 'en') {
  try {
    const langInstruction = language === 'hi' 
      ? "\nRespond strictly in Hindi. Your tone should be simple and rural-friendly." 
      : "\nRespond strictly in English. Your tone should be encouraging and simple.";

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(msg => ({
          role: msg.role === 'model' ? 'model' : 'user',
          parts: [{ text: msg.content }],
        })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: "You are AgriAssistant, a friendly and expert digital steward for farmers. Provide practical, localized, and easy-to-follow advice on crops, weather, and market prices. Keep responses concise and use an encouraging tone." + langInstruction,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my farming knowledge base right now. Please try again soon.";
  }
}
