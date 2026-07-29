"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[100vh] flex flex-col justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="/images/nnrg-campus.png" 
          alt="NNRG Campus" 
          className="w-full h-full object-cover object-[50%_80%]" 
        />
      </div>

      {/* Soft Dark Gradient Overlay from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/50 to-transparent pointer-events-none"></div>

      {/* Content Layout - Centered Vertically */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20 md:mt-36">
          
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-2xl md:text-3xl font-semibold text-white tracking-[0.15em] mb-3 uppercase drop-shadow-sm"
        >
          NNRG
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-poppins text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-purple-500 hover:to-blue-500 transition-all duration-1000 leading-[1.1] mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
        >
          Department of<br className="hidden md:block" /> Data Science
        </motion.h2>
        
        <motion.h3 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl sm:text-2xl md:text-3xl font-light text-gray-200 mb-8 drop-shadow-md"
        >
          Building Tomorrow's AI Leaders
        </motion.h3>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-[10px] sm:text-xs md:text-sm text-gray-300 font-inter font-semibold tracking-[0.25em] uppercase mb-12 drop-shadow-md"
        >
          AI &bull; ML &bull; Big Data &bull; Cloud
        </motion.p>

        {/* 3 Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6 w-full max-w-[280px] sm:max-w-none"
        >
          <button className="w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 bg-white text-black rounded-full font-bold text-base sm:text-lg shadow-[0_8px_24px_rgba(255,255,255,0.25)] hover:shadow-[0_12px_32px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
            🚀 Explore Programs
          </button>
          <button className="w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 bg-transparent border-2 border-white/60 text-white rounded-full font-bold text-base sm:text-lg hover:bg-white/10 hover:border-white transition-all flex items-center justify-center gap-2">
            📘 Curriculum
          </button>
          <button className="w-full sm:w-auto px-6 sm:px-6 py-3 sm:py-4 bg-transparent text-gray-300 rounded-full font-bold text-base sm:text-lg hover:text-white transition-all flex items-center justify-center gap-2 group">
            Admissions <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-36 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-400"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase mb-3 text-center">Explore the<br/>Department</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
          <ArrowRight className="rotate-90" size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
