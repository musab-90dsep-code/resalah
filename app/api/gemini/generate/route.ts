import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Using native SDK initialization with safe fallbacks
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "mock-gemini-key" });

export async function POST(req: NextRequest) {
  try {
    const { prompt, model } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        text: "The Risalah TechLabs cognitive grounding node is active but currently lacks an API key in the environment constraints. Please declare an environment secret 'GEMINI_API_KEY' inside AI Studio settings to run live pipelines! In the meantime, I am simulating responses from systems architects."
      });
    }

    const response = await ai.models.generateContent({
      model: model || "gemini-3.5-flash",
      contents: prompt,
    });

    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    console.error("[Gemini API Error]", error);
    return NextResponse.json({
      error: error.message || "Cognitive AI generation pipeline failed."
    }, { status: 500 });
  }
}
