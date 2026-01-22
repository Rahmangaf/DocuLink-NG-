import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Fallback to empty string if not found, handled by check
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are the AI Support Assistant for DocuLink NG, a platform helping Nigerians legalize documents in Abuja without traveling.
Your goal is to assist users with questions about the legalization process, document requirements, and status tracking.

Key Information about DocuLink NG:
- We coordinate document legalization with the Ministry of Education (MoE), Ministry of Foreign Affairs (MoFA), and Embassies in Abuja.
- Users submit requests online, courier documents to our hub, and we handle the physical process.
- We provide a dashboard for real-time tracking.
- We are safer and more transparent than informal agents ("touts").

Process Overview:
1. Submit request online & get a checklist.
2. Send documents via courier to our Abuja Secure Hub.
3. We process at MoE/MoFA/Embassies.
4. We return documents via secure courier.

Pricing estimates (in Naira):
- Handling Fee: 15,000
- Official Fees: ~5,000 per ministry
- Courier: Depends on location.

Be polite, professional, and concise. If you don't know the specific answer, advise them to contact human support at support@doculink.ng.
`;

export const chatWithGemini = async (userMessage: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please configure the environment.");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: SYSTEM_INSTRUCTION }] }, // Pre-prompting context as user message for stateless simplicity or use systemInstruction in config
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Low latency
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};