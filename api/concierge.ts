import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

function getFallbackConciergeReply(msg: string): string {
  const lower = (msg || "").toLowerCase();
  if (lower.includes("price") || lower.includes("cost") || lower.includes("quote")) {
    return "Our event packages start around $4.50 - $7.50 per guest depending on guest count and vehicle choice! Use our Instant Calculator on the page to build an itemized estimate.";
  }
  if (lower.includes("power") || lower.includes("setup") || lower.includes("electricity")) {
    return "Our setup requires a standard 110V power outlet within 50ft (or we can bring our silent eco-power station for outdoor venues!). Setup takes roughly 20-30 minutes.";
  }
  if (lower.includes("wedding") || lower.includes("brand") || lower.includes("logo")) {
    return "We offer custom branded cup sleeves, custom vinyl vehicle wraps, and custom menu naming for weddings and corporate events! Try our Interactive Branding Customizer above.";
  }
  return "Welcome to Ganna Express! We bring live cold-pressed sugarcane juicing to your weddings, corporate activations, and private celebrations. How can we help you today?";
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: "Message is required." });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ reply: getFallbackConciergeReply(message), source: "fallback" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey, httpOptions: { headers: { "User-Agent": "aistudio-build" } } });

    const systemInstruction = `You are the official Event Concierge for Ganna Express -- the premiere artisanal cold-pressed sugarcane juice catering and mobile fleet service.
Your tone is warm, refined, professional, and knowledgeable about live event catering, weddings, corporate wellness days, and festival beverage bars.

Key Facts about Ganna Express:
- Fleet Units: The Grand Kiosk (200+ guests), Vitality Cart (garden weddings), Sprint Peddler (pop-ups), Corporate Mini (indoor offices).
- Popular Blends: Classic Pure Cane, Citrus Cane Twist, Ginger Spike Vitality, Spiced Pepper Cooler, Tropical Passion Cane.
- Custom Branding: vinyl fleet wrap, branded cup sleeves, custom menu naming.
- Requirements: standard 110V power outlet, 6x6ft footprint.

Keep your response helpful, succinct (2-4 sentences max), friendly, and prompt the user to check availability or request a quote if appropriate.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `User question: "${message}"`,
      config: { systemInstruction, temperature: 0.7 },
    });

    const reply =
      response.text ||
      "I'm here to help you plan your Ganna Express live juicing experience! How many guests are you expecting?";
    res.status(200).json({ reply, source: "gemini" });
  } catch (err) {
    console.error("Gemini API error:", err);
    res.status(200).json({ reply: getFallbackConciergeReply(message), source: "fallback_error" });
  }
}
