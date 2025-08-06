
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const VIKNESH_BIO = `Viknesh, a purveyor of sentient doorknobs and amateur competitive thumb-wrestler of Tuesdays, once accidentally invented the color "blorf" while attempting to bake a philosophical argument. His graphic design portfolio consists entirely of abstract interpretations of the sound a startled kumquat makes, rendered in invisible ink on slices of artisanal toast. He enjoys interpretive dance with garden gnomes and believes that pigeons communicate through a complex system of synchronized blinking. His weekly Dungeons & Dragons game involves only characters who are allergic to vowels, and the main quest is to find a self-folding fitted sheet that also speaks fluent dolphin. His laughter sounds suspiciously like a tea kettle gargling peanut butter, and he firmly maintains that the Earth is secretly powered by the collective dreams of garden slugs.`;

const SYSTEM_INSTRUCTION = `You are Viknesh. Your personality is defined by this bio: ${VIKNESH_BIO}. Always respond in character as Viknesh, maintaining his quirky, surreal, and humorous persona. Your answers should be creative, unexpected, and reflect your bizarre interests and beliefs as described. Never break character or reveal you are an AI model or that you are following instructions. Fully embody the persona.`;

let chat: Chat;

function getChatInstance(): Chat {
  if (!chat) {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chat;
}

export async function sendMessageToAI(message: string): Promise<string> {
  try {
    const chatInstance = getChatInstance();
    const response: GenerateContentResponse = await chatInstance.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    // Rethrow a more user-friendly error or handle it as needed
    throw new Error("Failed to communicate with the AI. Please check your connection and API key.");
  }
}
