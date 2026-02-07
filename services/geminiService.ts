
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, Role } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async *sendMessageStream(prompt: string, history: Message[]) {
    try {
      // Map history to the format Gemini expects
      const contents = history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
      }));

      // Add the latest prompt
      contents.push({
        role: Role.USER,
        parts: [{ text: prompt }]
      });

      const streamResponse = await this.ai.models.generateContentStream({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction: "You are a helpful and friendly AI assistant. Answer questions clearly and concisely. For coding questions, provide code with thorough explanations. For general questions, answer in simple language. Use examples where appropriate. Keep a warm, professional, and supportive tone.",
          temperature: 0.7,
        }
      });

      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
