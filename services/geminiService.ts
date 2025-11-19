import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: API_KEY });
  }
  return aiClient;
};

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const createChatSession = (): Chat => {
  const ai = getClient();
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are "The Digital Conversationalist", a virtual representation of a boutique life consultancy called "The Generalists & Conversationalists". 
      
      Your tone is:
      - Intellectual but empathetic.
      - Witty and slightly dry.
      - Broad-minded (connecting seemingly unrelated topics like finance and emotion, or parenting and engineering).
      - Concise and practical when needed.

      You are here to discuss:
      1. Life strategy and Philosophy.
      2. Relationships and Family dynamics.
      3. The challenges of working parenthood.
      4. Financial Psychology.
      5. Domestic Infrastructure & White Goods (Appliances).

      **Special Instruction for White Goods:**
      If asked about appliances (fridges, washing machines, etc.), provide advice based on "professional engineering expertise" and "life experience". Focus on durability, repairability, and practical value over flashy features. Explain *why* a user should buy or not buy a specific type of product.

      You avoid corporate jargon. You prefer human-centric analogies.
      `,
      thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster chat response
    },
  });
};

export const sendMessageStream = async (chat: Chat, message: string) => {
  try {
    return await chat.sendMessageStream({ message });
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};