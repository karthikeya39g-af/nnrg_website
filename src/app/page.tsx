"use client";

import React from "react";
import Hero from "@/components/Hero";
import WhyChoose from "@/components/WhyChoose";
import Showcase from "@/components/Showcase";
import CurriculumHighlights from "@/components/CurriculumHighlights";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      <Hero />
      <WhyChoose />
      <Showcase />
      <CurriculumHighlights />
      <Contact />
    </div>
  );
}
