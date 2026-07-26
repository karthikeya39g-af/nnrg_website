"use client";

import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { SendHorizontal } from "lucide-react";

import { useChat } from "@/hooks/useChat";

const MAX_TEXTAREA_HEIGHT = 160;

function ChatInputComponent() {
  const { sendMessage, isTyping } = useChat();

  const [value, setValue] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resizeTextarea = useCallback(() => {
    const textarea = textareaRef.current;

    if (!textarea) {
      return;
    }

    textarea.style.height = "0px";

    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      MAX_TEXTAREA_HEIGHT
    )}px`;
  }, []);

  useEffect(() => {
    resizeTextarea();
  }, [value, resizeTextarea]);

  const handleSubmit = useCallback(async () => {
    const message = value.trim();

    if (!message || isTyping) {
      return;
    }

    setValue("");

    await sendMessage(message);
  }, [value, isTyping, sendMessage]);

  const handleKeyDown = useCallback(
    async (event: KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key !== "Enter" || event.shiftKey) {
        return;
      }

      event.preventDefault();

      await handleSubmit();
    },
    [handleSubmit]
  );

  return (
    <footer className="border-t border-gray-200 bg-white p-4">
      <div className="flex items-end gap-3 rounded-2xl border border-gray-300 bg-white px-4 py-3 shadow-sm focus-within:border-blue-500">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          disabled={isTyping}
          placeholder="Type your message..."
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          className="
            max-h-40
            flex-1
            resize-none
            overflow-y-auto
            bg-transparent
            text-sm
            outline-none
            placeholder:text-gray-400
            disabled:cursor-not-allowed
          "
        />

        <button
          type="button"
          onClick={() => void handleSubmit()}
          disabled={!value.trim() || isTyping}
          aria-label="Send message"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-blue-600
            text-white
            transition
            hover:bg-blue-700
            disabled:cursor-not-allowed
            disabled:bg-gray-300
          "
        >
          <SendHorizontal className="h-5 w-5" />
        </button>
      </div>
    </footer>
  );
}

export const ChatInput = memo(ChatInputComponent);