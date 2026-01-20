
import { GoogleGenAI, Type } from "@google/genai";
import { AdInsights } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const analyzeMarketingData = async (data: AdInsights[]) => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    As a world-class Meta Ads media buyer, analyze the following lifetime performance data from multiple ad accounts.
    Provide a concise summary, identify the best and worst performing accounts, and give 3 actionable recommendations to improve overall ROAS.
    
    Data:
    ${JSON.stringify(data, null, 2)}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to generate AI insights. Please check your data or try again later.";
  }
};
