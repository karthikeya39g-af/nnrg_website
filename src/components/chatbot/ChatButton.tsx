"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Bot } from "lucide-react";

import { useChat } from "@/hooks/useChat";

const buttonAnimation = {
  initial: {
    opacity: 0,
    scale: 0.8,
    y: 24,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
  },
  whileHover: {
    scale: 1.05,
  },
  whileTap: {
    scale: 0.95,
  },
};

function ChatButtonComponent() {
  const { toggleChat } = useChat();

  return (
    <motion.button
      type="button"
      aria-label="Open AI Assistant"
      onClick={toggleChat}
      initial={buttonAnimation.initial}
      animate={buttonAnimation.animate}
      whileHover={buttonAnimation.whileHover}
      whileTap={buttonAnimation.whileTap}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-full
        bg-blue-600
        text-white
        shadow-xl
        ring-1
        ring-blue-500/20
        transition-colors
        hover:bg-blue-700
        focus:outline-none
        focus-visible:ring-4
        focus-visible:ring-blue-300
      "
    >
      <Bot className="h-7 w-7" strokeWidth={2.2} />
    </motion.button>
  );
}

export const ChatButton = memo(ChatButtonComponent);