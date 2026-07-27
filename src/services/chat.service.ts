import type { ChatMessage } from "@/types/chat";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/chat`;
const STREAM_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/chat/stream`;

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

  static async streamMessage(
    messages: ChatMessage[],
    onChunk: (chunk: string) => void,
  ): Promise<void> {
    const payload: BackendMessage[] = messages.map((message) => ({
      role: message.role,
      content: message.content,
    }));

    const response = await fetch(STREAM_API_URL, {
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

    if (!response.body) {
      throw new Error("Streaming not supported.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      onChunk(decoder.decode(value));
    }
  }
}