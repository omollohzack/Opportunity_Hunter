
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzePost = async (title: string, body: string, subreddit: string): Promise<string> => {
  const prompt = `
    Analyze this post from r/${subreddit}.
    Title: ${title}
    Body Snippet: ${body.substring(0, 500)}...

    Task:
    1. Is this a legitimate opportunity (deal, grant, money-making method, freebie)?
    2. Ignore simple questions or spam.
    3. If valid, write a VERY concise (1 sentence) summary of the value proposition.
    4. If invalid/spam, return "SKIP".

    Output format: Just the summary or "SKIP".
    `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error(`Gemini AI Error: ${error}`);
    return "SKIP"; // Fail safely by skipping
  }
};
