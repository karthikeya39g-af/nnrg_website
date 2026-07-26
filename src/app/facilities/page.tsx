"use client";

import React from "react";
import Book from "@/components/facilities/Book";
import { spreads, generatePagesFromSpreads } from "@/components/facilities/BookPages";

export default function Facilities() {
  return (
    <div className="relative min-h-screen bg-[#1c1917] overflow-hidden flex flex-col pt-16 pb-8 px-4 md:px-8">
      {/* Premium Desktop Scene Background */}
      
      {/* 1. Wooden Desk Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.15] bg-[url('https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=2000')] bg-cover bg-center mix-blend-multiply" />
      
      {/* 2. Ambient Warm Lighting (Lamp effect) */}
      <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-amber-600/10 rounded-full blur-[150px] z-0 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-orange-900/20 rounded-full blur-[150px] z-0 pointer-events-none" />
      
      {/* 3. Blurred Library Shelves in background */}
      <div className="absolute top-0 left-0 right-0 h-[40vh] z-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000')] bg-cover bg-bottom blur-sm mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* 4. Subtle Dust Particles (CSS simulated) */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj4KICA8ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjEiPgogICAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMSIgLz4KICAgIDxjaXJjbGUgY3g9IjE1MCIgY3k9IjI1MCIgcj0iMC41IiAvPgogICAgPGNpcmNsZSBjeD0iMzUwIiBjeT0iMTUwIiByPSIxLjUiIC8+CiAgICA8Y2lyY2xlIGN4PSIyNTAiIGN5PSIzNTAiIHI9IjEiIC8+CiAgPC9nPgo8L3N2Zz4=')] bg-repeat opacity-30 mix-blend-screen pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        <Book autoOpenDelay={1500}>
          {generatePagesFromSpreads(spreads)}
        </Book>
      </div>
    </div>
  );
}
