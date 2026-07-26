"use client";

import { memo } from "react";
import clsx from "clsx";

import type { ChatMessage } from "@/types/chat";

interface MessageBubbleProps {
  message: ChatMessage;
}

function MessageBubbleComponent({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={clsx(
        "flex w-full",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={clsx(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm",
          "break-words whitespace-pre-wrap",
          isUser
            ? "rounded-br-md bg-blue-600 text-white"
            : "rounded-bl-md border border-gray-200 bg-white text-gray-900"
        )}
      >
        <p>{message.content}</p>

        <span
          className={clsx(
            "mt-2 block text-right text-[11px]",
            isUser ? "text-blue-100" : "text-gray-400"
          )}
        >
          {new Intl.DateTimeFormat("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }).format(message.createdAt)}
        </span>
      </div>
    </div>
  );
}

export const MessageBubble = memo(MessageBubbleComponent);