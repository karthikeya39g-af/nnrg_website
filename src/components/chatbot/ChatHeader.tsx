"use client";

import { memo } from "react";
import { Bot, Minimize2, X } from "lucide-react";

import { useChat } from "@/hooks/useChat";

function ChatHeaderComponent() {
  const { closeChat } = useChat();

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur">
          <Bot className="h-6 w-6" />
        </div>

        <div>
          <h2 className="text-sm font-semibold">
            NNRG AI Assistant
          </h2>

          <div className="mt-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />

            <span className="text-xs text-blue-100">
              Online
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Minimize chat"
          className="rounded-md p-2 transition hover:bg-white/10"
        >
          <Minimize2 className="h-4 w-4" />
        </button>

        <button
          type="button"
          aria-label="Close chat"
          onClick={closeChat}
          className="rounded-md p-2 transition hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

export const ChatHeader = memo(ChatHeaderComponent);