"use client";

import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useChat } from "@/hooks/useChat";

import { ChatHeader } from "./ChatHeader";
import { ChatMessages } from "./ChatMessages";
import { SuggestedQuestions } from "./SuggestedQuestions";
import { ChatInput } from "./ChatInput";

function ChatWindowComponent() {
  const { isOpen } = useChat();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          key="chat-window"
          initial={{
            opacity: 0,
            y: 24,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 24,
            scale: 0.95,
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
          className="
            fixed
            bottom-24
            right-6
            z-50
            flex
            h-[700px]
            w-[400px]
            max-w-[calc(100vw-2rem)]
            flex-col
            overflow-hidden
            rounded-3xl
            border
            border-gray-200
            bg-white
            shadow-2xl
            sm:h-[700px]
            max-sm:bottom-0
            max-sm:right-0
            max-sm:h-[100dvh]
            max-sm:w-full
            max-sm:max-w-full
            max-sm:rounded-none
          "
        >
          <ChatHeader />

          <ChatMessages />

          <SuggestedQuestions />

          <ChatInput />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export const ChatWindow = memo(ChatWindowComponent);