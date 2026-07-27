import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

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

export function ChatProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      const message = content.trim();

      if (!message || isTyping) {
        return;
      }

      setIsTyping(true);

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: message,
        createdAt: new Date(),
      };

      const assistantId = crypto.randomUUID();

      const assistantMessage: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
        createdAt: new Date(),
      };

      const updatedMessages = [
        ...messages,
        userMessage,
      ];

      // Add both user and assistant messages together
      setMessages([
        ...updatedMessages,
        assistantMessage,
      ]);

      try {
        await ChatService.streamMessage(
          updatedMessages,
          (chunk: string) => {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantId
                  ? {
                      ...msg,
                      content: msg.content + chunk,
                    }
                  : msg,
              ),
            );
          },
        );
      } catch (error) {
        console.error("Failed to send message:", error);

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId
              ? {
                  ...msg,
                  content: "Sorry, something went wrong.",
                }
              : msg,
          ),
        );
      } finally {
        setIsTyping(false);
      }
    },
    [messages, isTyping],
  );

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

  if (!context) {
    throw new Error(
      "useChatContext must be used within a ChatProvider",
    );
  }

  return context;
}