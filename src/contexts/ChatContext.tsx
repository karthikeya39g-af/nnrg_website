import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { ChatMessage } from "@/types/chat";
import { ChatService } from "@/services/chat.service";

interface ChatContextValue {
  isOpen: boolean;
  toggleChat: () => void;
  closeChat: () => void;
  messages: ChatMessage[];
  sendMessage: (content: string) => Promise<void>;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const toggleChat = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeChat = useCallback(() => setIsOpen(false), []);

  const createUserMessage = (content: string): ChatMessage => ({
    id: crypto.randomUUID(),
    role: "user",
    content,
    createdAt: new Date(),
  });

  const sendMessage = useCallback(async (content: string) => {
    const message = content.trim();

    if (!message) {
      return;
    }

    const userMessage = createUserMessage(message);
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setIsTyping(true);

    try {
      const assistantMessage = await ChatService.sendMessage(updatedMessages);
      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsTyping(false);
    }
  }, [messages]);

  return (
    <ChatContext.Provider
      value={{
        isOpen,
        toggleChat,
        closeChat,
        messages,
        sendMessage,
        isTyping,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChatContext() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
}