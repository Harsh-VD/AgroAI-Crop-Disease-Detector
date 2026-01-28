
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not found.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        isHealthy: {
            type: Type.BOOLEAN,
            description: "A boolean indicating if the plant is healthy. True if healthy, false if a disease is detected."
        },
        diseaseName: {
            type: Type.STRING,
            description: "The common name of the disease. If healthy, this should be 'Healthy'."
        },
        description: {
            type: Type.STRING,
            description: "A brief, one to two sentence description of the disease or a confirmation of health."
        },
        symptoms: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of common visual symptoms of the disease. Should be an empty array if healthy."
        },
        possibleTreatments: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of suggested treatments (chemical and organic). Should be an empty array if healthy."
        },
        preventionTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of tips to prevent the disease in the future. Should be an empty array if healthy."
        },
        confidenceScore: {
            type: Type.NUMBER,
            description: "A confidence score (from 0.0 to 1.0) for the diagnosis. Omit this field if the plant is healthy."
        }
    },
    required: ["isHealthy", "diseaseName", "description", "symptoms", "possibleTreatments", "preventionTips"]
};

export async function analyzeCropImage(base64Image: string, mimeType: string): Promise<AnalysisResult> {
  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType,
    },
  };

  const textPart = {
    text: `You are an expert plant pathologist. Analyze the provided image of a plant leaf. Identify any diseases. If the plant is healthy, state so clearly. If a disease is present, provide detailed information about it, including a confidence score for your diagnosis. Omit the confidenceScore field for healthy plants. Respond ONLY with a JSON object that matches the provided schema.`
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const result: AnalysisResult = JSON.parse(jsonString);
    return result;

  } catch (error) {
    console.error("Error analyzing image with Gemini API:", error);
    throw new Error("Failed to get analysis from AI service.");
  }
}
