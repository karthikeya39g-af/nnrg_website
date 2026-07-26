"use client";

import { memo, useEffect, useRef } from "react";

import { useChat } from "@/hooks/useChat";

import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

function ChatMessagesComponent() {
  const { messages, isTyping } = useChat();

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 px-4 py-4">
      <div className="flex flex-col gap-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
          />
        ))}

        {isTyping && <TypingIndicator />}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export const ChatMessages = memo(ChatMessagesComponent);