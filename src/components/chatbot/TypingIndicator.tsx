"use client";

import { memo } from "react";
import { motion } from "framer-motion";

const dotTransition = {
  duration: 0.6,
  repeat: Infinity,
  repeatType: "reverse" as const,
  ease: "easeInOut",
};

const dotVariants = {
  animate: {
    y: [-2, -8, -2],
  },
};

function TypingIndicatorComponent() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-gray-200 bg-white px-4 py-3 shadow-sm">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            variants={dotVariants}
            animate="animate"
            transition={{
              ...dotTransition,
              delay: index * 0.15,
            }}
            className="h-2 w-2 rounded-full bg-gray-400"
          />
        ))}
      </div>
    </div>
  );
}

export const TypingIndicator = memo(TypingIndicatorComponent);