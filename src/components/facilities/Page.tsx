import React, { ReactNode } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

export interface PageProps {
  front: ReactNode;
  back: ReactNode;
  index?: number;
  currentPage?: number;
  isCover?: boolean;
}

export default function Page({ front, back, index = 0, currentPage = 0, isCover }: PageProps) {
  // If currentPage > index, the page is turned (folded to the left).
  const isTurned = currentPage > index;
  
  return (
    <motion.div
      className="absolute top-0 right-0 w-1/2 h-full origin-left pointer-events-auto"
      initial={false}
      animate={{
        rotateY: isTurned ? -180 : 0,
        zIndex: isTurned ? index : 100 - index,
      }}
      transition={{
        type: "spring",
        stiffness: 40,
        damping: 20,
        mass: 1.5,
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Front Face (Right Side of Spread) */}
      <div
        className={`absolute inset-0 ${
          isCover ? "bg-transparent" : "bg-[#faf9f6]"
        } overflow-hidden shadow-[inset_15px_0_30px_rgba(0,0,0,0.06),-10px_10px_20px_rgba(0,0,0,0.15)] rounded-r-xl`}
        style={{ backfaceVisibility: "hidden" }}
      >
        {front}
        {/* Page Curl/Shadow Overlay (Spine Shadow) */}
        {!isCover && (
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
        )}
      </div>

      {/* Back Face (Left Side of Spread when turned) */}
      <div
        className={`absolute inset-0 ${
          isCover ? "bg-[#111e3b]" : "bg-[#faf9f6]"
        } overflow-hidden shadow-[inset_-15px_0_30px_rgba(0,0,0,0.06),10px_10px_20px_rgba(0,0,0,0.15)] rounded-l-xl`}
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
      >
        {back}
        {/* Page Curl/Shadow Overlay (Spine Shadow) */}
        {!isCover && (
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
        )}
      </div>
    </motion.div>
  );
}
