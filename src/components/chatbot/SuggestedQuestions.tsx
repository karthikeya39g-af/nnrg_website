"use client";

import { memo } from "react";

import { useChat } from "@/hooks/useChat";

const SUGGESTED_QUESTIONS = [
  "What courses are offered at NNRG?",
  "How can I apply for admission?",
  "Tell me about placements.",
  "Do you have hostel facilities?",
  "How can I contact the college?",
] as const;

function SuggestedQuestionsComponent() {
  const { messages, sendMessage, isTyping } = useChat();

  if (messages.length > 1) {
    return null;
  }

  const handleClick = async (question: string) => {
    if (isTyping) {
      return;
    }

    await sendMessage(question);
  };

  return (
    <section className="border-t border-gray-100 bg-white px-4 py-4">
      <p className="mb-3 text-sm font-medium text-gray-600">
        Try asking...
      </p>

      <div className="flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => void handleClick(question)}
            disabled={isTyping}
            className="
              rounded-full
              border
              border-gray-200
              bg-gray-50
              px-3
              py-2
              text-sm
              text-gray-700
              transition
              hover:border-blue-500
              hover:bg-blue-50
              hover:text-blue-700
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {question}
          </button>
        ))}
      </div>
    </section>
  );
}

export const SuggestedQuestions = memo(SuggestedQuestionsComponent);