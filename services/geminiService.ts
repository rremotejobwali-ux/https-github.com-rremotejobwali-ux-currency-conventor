import { GoogleGenAI } from "@google/genai";
import { ConversionResult, GroundingChunk } from "../types";

const apiKey = process.env.API_KEY;

// Singleton instance
let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai && apiKey) {
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
};

export const convertCurrency = async (
  amount: number,
  from: string,
  to: string
): Promise<ConversionResult> => {
  const aiInstance = getAI();
  if (!aiInstance) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const prompt = `
    Find the latest real-time exchange rate to convert ${amount} ${from} to ${to}.
    
    Strictly follow these output rules:
    1. Use Google Search to find the most current rate.
    2. Start your response with "RESULT: <converted_amount>" where <converted_amount> is just the number (e.g. RESULT: 123.45).
    3. On a new line, write "RATE: <exchange_rate>" (e.g. RATE: 0.85).
    4. On a new line, provide a very brief, friendly 1-sentence summary of the conversion and the current market context if notable.
    
    Example output format:
    RESULT: 94.50
    RATE: 0.945
    The US Dollar is currently trading strong against the Euro due to recent economic reports.
  `;

  try {
    const response = await aiInstance.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];

    // Parse the structured text response
    const resultMatch = text.match(/RESULT:\s*([\d,.]+)/i);
    const rateMatch = text.match(/RATE:\s*([\d,.]+)/i);

    let convertedAmount: number | string = "---";
    let rate: number | string = "---";
    let explanation = text;

    if (resultMatch && resultMatch[1]) {
      convertedAmount = parseFloat(resultMatch[1].replace(/,/g, ''));
    }
    
    if (rateMatch && rateMatch[1]) {
      rate = parseFloat(rateMatch[1].replace(/,/g, ''));
    }

    // Clean up explanation by removing the technical lines if parsing was successful
    if (resultMatch && rateMatch) {
       explanation = text
        .replace(/RESULT:.*\n?/, '')
        .replace(/RATE:.*\n?/, '')
        .trim();
    }

    return {
      amount,
      from,
      to,
      convertedAmount,
      rate,
      explanation,
      timestamp: new Date().toLocaleTimeString(),
      sources: groundingChunks
    };

  } catch (error) {
    console.error("Gemini Conversion Error:", error);
    throw new Error("Failed to convert currency. Please try again.");
  }
};

export const interpretSmartQuery = async (query: string): Promise<{ amount: number, from: string, to: string } | null> => {
  const aiInstance = getAI();
    if (!aiInstance) {
    return null;
  }

  // Use Gemini to extract intent from natural language
  // We don't use search here, just NLP
  try {
    const prompt = `
      Extract the amount, source currency code (3 letters), and target currency code (3 letters) from this query: "${query}".
      Return ONLY a JSON object with keys: "amount" (number), "from" (string), "to" (string).
      If unclear, return null.
      Assume "bucks" is USD, "quid" is GBP, etc.
      Example input: "Convert 50 dollars to yen"
      Example output: {"amount": 50, "from": "USD", "to": "JPY"}
    `;

    const response = await aiInstance.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (e) {
    console.warn("Failed to interpret query", e);
    return null;
  }
}
