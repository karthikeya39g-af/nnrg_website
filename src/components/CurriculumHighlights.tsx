"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Laptop, Code, Brain, Rocket, CheckCircle, ArrowRight } from "lucide-react";

const JOURNEY = [
  {
    year: "Year 1",
    title: "Foundation",
    color: "from-blue-400 to-blue-600",
    border: "border-blue-200",
    bg: "bg-blue-50",
    textGrad: "from-blue-400 to-blue-600",
    icon: Laptop,
    description:
      "Build a strong foundation in programming, mathematics, and problem-solving while developing analytical thinking and communication skills.",
    highlights: [
      "Programming Fundamentals",
      "Python Programming",
      "Data Structures",
      "Engineering Mathematics",
      "Communication Skills",
    ],
    skills: ["Problem Solving", "Logical Thinking", "Python", "Algorithm Design"],
  },
  {
    year: "Year 2",
    title: "Development",
    color: "from-purple-400 to-purple-600",
    border: "border-purple-200",
    bg: "bg-purple-50",
    textGrad: "from-purple-400 to-purple-600",
    icon: Code,
    description:
      "Transition into core software engineering concepts, database design, and object-oriented programming to build functional applications.",
    highlights: [
      "Java Programming",
      "Database Management",
      "Software Engineering",
      "Operating Systems",
      "Machine Learning Basics",
    ],
    skills: ["Java", "SQL", "Software Architecture", "Web Development"],
  },
  {
    year: "Year 3",
    title: "AI & Analytics",
    color: "from-orange-400 to-orange-600",
    border: "border-orange-200",
    bg: "bg-orange-50",
    textGrad: "from-orange-400 to-orange-600",
    icon: Brain,
    description:
      "Dive deep into Artificial Intelligence, machine learning models, neural networks, and big data processing.",
    highlights: [
      "Machine Learning",
      "Deep Learning",
      "Big Data Analytics",
      "Cloud Computing",
      "Natural Language Processing",
    ],
    skills: ["TensorFlow", "Data Mining", "Hadoop/Spark", "AWS/Azure"],
  },
  {
    year: "Year 4",
    title: "Career & Specialization",
    color: "from-emerald-400 to-emerald-600",
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    textGrad: "from-emerald-400 to-emerald-600",
    icon: Rocket,
    description:
      "Finalize your expertise with specialized electives, real-world internships, and a comprehensive capstone project.",
    highlights: [
      "Professional Electives",
      "Capstone Project",
      "Industrial Internship",
      "Research Paper",
      "Placement Preparation",
    ],
    skills: ["Project Management", "Research", "Product Development", "Interview Readiness"],
  },
];

export default function CurriculumHighlights() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="curriculum" className="w-full py-24 bg-gray-50 relative overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #000 1px, transparent 0)", backgroundSize: "32px 32px" }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-5">
              🎓 Academic Journey
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5 tracking-tight">
              Your Four-Year Learning Journey
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Discover how every semester builds your knowledge, skills, and career readiness — from the basics to becoming an AI professional.
            </p>
          </motion.div>
        </div>

        {/* Year Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {JOURNEY.map((year, idx) => {
            const isExpanded = expanded === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden cursor-pointer
                  ${isExpanded ? year.border + " shadow-xl -translate-y-1" : "border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5"}`}
                onClick={() => setExpanded(isExpanded ? null : idx)}
              >
                {/* Top gradient bar */}
                <div className={`h-1.5 bg-gradient-to-r ${year.color}`} />

                <div className="p-6">
                  {/* Icon + Year */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-11 h-11 rounded-xl ${year.bg} flex items-center justify-center flex-shrink-0`}>
                      <year.icon size={22} className="text-gray-700" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-gray-900">{year.year}</h3>
                      <p className={`text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r ${year.textGrad}`}>
                        {year.title}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{year.description}</p>

                  {/* Highlights */}
                  <ul className="space-y-1.5">
                    {year.highlights.slice(0, 3).map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${year.color} flex-shrink-0`} />
                        {h}
                      </li>
                    ))}
                    {year.highlights.length > 3 && !isExpanded && (
                      <li className="text-xs text-gray-400 pl-3.5">+{year.highlights.length - 3} more…</li>
                    )}
                  </ul>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-gray-100 space-y-3">
                          {year.highlights.slice(3).map((h, i) => (
                            <div key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                              <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${year.color} flex-shrink-0`} />
                              {h}
                            </div>
                          ))}
                          <div className="pt-2">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Skills You'll Gain</p>
                            <div className="flex flex-wrap gap-1.5">
                              {year.skills.map((s, i) => (
                                <span key={i} className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${year.border} ${year.bg} text-gray-700`}>
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button className="mt-4 text-xs font-bold text-gray-400 hover:text-gray-700 transition-colors w-full text-center">
                    {isExpanded ? "Show less ↑" : "Show more ↓"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity shadow-xl shadow-indigo-500/20"
          >
            Explore Full Curriculum Roadmap <ArrowRight size={20} />
          </Link>
          <p className="text-gray-400 text-sm mt-3">
            Includes career mapping, electives, skills tracker & semester-wise subjects
          </p>
        </motion.div>
      </div>
    </section>
  );
}
