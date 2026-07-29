"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, BookOpen, ChevronDown, ExternalLink, CheckCircle } from "lucide-react";

const regulations = [
  {
    id: "R25",
    title: "R25 Regulations",
    year: "2025 onwards",
    description: "Applicable to students admitted from the academic year 2025-26 onward. Introduced with updated curricula aligned to NEP 2020.",
    color: "brand-blue",
    bg: "bg-brand-blue/10",
    border: "border-brand-blue",
    textColor: "text-brand-blue",
    key_points: [
      "Choice-Based Credit System (CBCS) with flexible curriculum",
      "Minimum 160 credits required for B.Tech degree",
      "CGPA system with 10-point grading scale",
      "Exit options after 2nd year (Diploma) or 3rd year (B.Sc.)",
      "Mandatory internship in 3rd/4th year",
      "Project-based learning with 2 mini-projects",
      "Value-added courses and MOOCs integration",
    ],
  },
  {
    id: "R22",
    title: "R22 Regulations",
    year: "2022 – 2025",
    description: "Applicable to students admitted from the academic year 2022-23 to 2024-25. Updated to align with industry requirements and NEP guidelines.",
    color: "brand-purple",
    bg: "bg-brand-purple/10",
    border: "border-brand-purple",
    textColor: "text-brand-purple",
    key_points: [
      "Minimum 160 credits required for B.Tech degree",
      "CGPA system with 10-point grading scale",
      "Minimum CGPA of 5.0 required to pass",
      "Maximum 3 attempts per subject",
      "Mandatory internship / industrial training",
      "Project in 4th year (both semesters)",
      "Lateral entry students must complete bridge courses",
    ],
  },
  {
    id: "R20",
    title: "R20 Regulations",
    year: "2020 – 2022",
    description: "Applicable to B.Tech batches admitted in 2020-21 and 2021-22. Introduced as part of curriculum revision post-COVID.",
    color: "brand-red",
    bg: "bg-brand-red/10",
    border: "border-brand-red",
    textColor: "text-brand-red",
    key_points: [
      "Minimum 160 credits for B.Tech",
      "OGPA/CGPA-based performance evaluation",
      "Max 3 attempts allowed per subject",
      "Mandatory audit courses (non-credit)",
      "Industrial internship mandatory",
      "Minor project in 3rd year",
      "Major project in 4th year",
    ],
  },
];

export default function RegulationsPage() {
  const [open, setOpen] = useState<string | null>("R25");

  return (
    <div className="min-h-screen bg-[#fafafc]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <FileText size={16} /> Academic Rules
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Academic Regulations</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Understanding the rules and regulations that govern your academic journey at NNRG.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Regulations Accordion */}
      <section className="max-w-4xl mx-auto px-6 py-16 space-y-5">
        {regulations.map((reg) => (
          <motion.div key={reg.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className={`bg-white rounded-2xl shadow-md border-l-4 ${reg.border} overflow-hidden`}>
            <button
              onClick={() => setOpen(open === reg.id ? null : reg.id)}
              className="w-full flex items-center justify-between p-7 text-left"
            >
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${reg.bg} ${reg.textColor}`}>{reg.year}</span>
                  <h2 className="text-xl font-bold text-gray-900">{reg.title}</h2>
                </div>
                <p className="text-gray-500 text-sm">{reg.description}</p>
              </div>
              <ChevronDown
                className={`flex-shrink-0 ml-4 text-gray-400 transition-transform ${open === reg.id ? "rotate-180" : ""}`}
                size={22}
              />
            </button>

            {open === reg.id && (
              <div className="px-7 pb-7 border-t border-gray-100">
                <h3 className="font-semibold text-gray-900 mt-5 mb-4">Key Points:</h3>
                <ul className="space-y-3">
                  {reg.key_points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle size={16} className={`${reg.textColor} mt-0.5 flex-shrink-0`} />
                      <span className="text-gray-600 text-sm leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://www.nnrg.edu.in/rules-and-regulations.php"
                  target="_blank" rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl ${reg.bg} ${reg.textColor} font-semibold text-sm hover:opacity-80 transition-opacity`}
                >
                  Download Full Regulations <ExternalLink size={14} />
                </a>
              </div>
            )}
          </motion.div>
        ))}
      </section>

      {/* General Rules */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">General Academic Rules</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Attendance", desc: "Minimum 75% attendance is mandatory in each subject to appear for university examinations." },
              { title: "Internal Marks", desc: "30% of the final grade is based on internal assessments, assignments, and mid-term exams." },
              { title: "External Exams", desc: "70% of the final grade comes from JNTUH university end-semester examinations." },
              { title: "Grade System", desc: "10-point grading system. Grade O (Outstanding) = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5." },
              { title: "Backlog Policy", desc: "Students with backlogs can attempt supplementary exams. Max 3 attempts per subject." },
              { title: "Promotion Rules", desc: "Specific JNTUH promotion rules apply for moving from year to year." },
            ].map((rule, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <BookOpen size={16} className="text-brand-blue" />
                  {rule.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{rule.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
