"use client";

import React, { useState, useEffect, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, PanInfo } from "framer-motion";

interface BookProps {
  children: ReactNode[];
  autoOpenDelay?: number;
}

export default function Book({ children, autoOpenDelay }: BookProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = React.Children.count(children);
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage((prev) => prev - 1);
  };

  useEffect(() => {
    if (autoOpenDelay && currentPage === 0) {
      const timer = setTimeout(() => {
        setCurrentPage(1);
      }, autoOpenDelay);
      return () => clearTimeout(timer);
    }
  }, [autoOpenDelay, currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextPage();
      if (e.key === "ArrowLeft") prevPage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, totalPages]);

  return (
    <div className="relative w-full h-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Scene Container */}
      <motion.div
        className="relative w-full max-w-[1400px] h-[85vh] md:h-[90vh] mx-auto flex items-center justify-center"
        style={{ perspective: "4000px" }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.1}
        onDragEnd={(e, { offset, velocity }: PanInfo) => {
          const swipe = swipePower(offset.x, velocity.x);
          if (swipe < -swipeConfidenceThreshold) {
            nextPage();
          } else if (swipe > swipeConfidenceThreshold) {
            prevPage();
          }
        }}
      >
        {/* Book shadow & spine depth */}
        <div className="absolute inset-0 max-w-[1200px] h-[90%] mx-auto top-1/2 -translate-y-1/2 bg-black/60 blur-3xl rounded-[3rem] -z-10" />

        <div className="relative w-full h-full flex items-center justify-center">
          {/* The open book container */}
          <div
            className="relative w-[95%] max-w-[1200px] h-[90%] preserve-3d"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Book Spine Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[8px] bg-gradient-to-r from-transparent via-black/20 to-transparent -translate-x-1/2 z-10 pointer-events-none" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/20 -translate-x-1/2 z-10 pointer-events-none" />

            {/* Back cover (visible slightly behind pages) */}
            <div className="absolute inset-0 bg-[#0a1224] rounded-xl shadow-2xl -z-20 border border-white/5 transform translate-y-2 scale-[1.01]" />

            {/* Render pages */}
            {React.Children.map(children, (child, index) => {
              if (React.isValidElement(child)) {
                return React.cloneElement(child as React.ReactElement<any>, {
                  index,
                  currentPage,
                });
              }
              return child;
            })}
          </div>
        </div>
      </motion.div>

      {/* Navigation Buttons */}
      <button
        onClick={prevPage}
        disabled={currentPage === 0}
        className={`absolute left-4 md:left-12 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/5 backdrop-blur-md text-white/50 hover:text-white hover:bg-white/10 transition-all z-50 border border-white/10 ${
          currentPage === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <ChevronLeft size={36} strokeWidth={1} />
      </button>

      <button
        onClick={nextPage}
        disabled={currentPage === totalPages}
        className={`absolute right-4 md:right-12 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/5 backdrop-blur-md text-white/50 hover:text-white hover:bg-white/10 transition-all z-50 border border-white/10 ${
          currentPage === totalPages ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <ChevronRight size={36} strokeWidth={1} />
      </button>

      {/* Page Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
        <span className="text-white/40 text-xs font-serif tracking-[0.2em]">PAGE</span>
        <div className="px-4 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[#d4af37] text-sm font-serif">
          {currentPage === 0 ? "COVER" : `${currentPage * 2 - 1} - ${currentPage * 2}`}
        </div>
        <span className="text-white/40 text-xs font-serif tracking-[0.2em]">OF {totalPages * 2}</span>
      </div>
    </div>
  );
}
