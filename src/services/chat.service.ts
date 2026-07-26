import type { ChatMessage } from "@/types/chat";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/chat`;

interface ChatApiResponse {
  response: string;
}

interface BackendMessage {
  role: "user" | "assistant";
  content: string;
}

export class ChatService {
  static async sendMessage(
    messages: ChatMessage[],
  ): Promise<ChatMessage> {
    const payload: BackendMessage[] = messages.map((message) => ({
      role: message.role,
      content: message.content,
    }));

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: payload,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to contact AI server.");
    }

    const data = (await response.json()) as ChatApiResponse;

    return {
      id: crypto.randomUUID(),
      role: "assistant",
      content: data.response,
      createdAt: new Date(),
    };
  }
}