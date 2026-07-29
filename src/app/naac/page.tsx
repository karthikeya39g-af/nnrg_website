"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Award, ExternalLink, Download, CheckCircle } from "lucide-react";

const criteria = [
  { num: "1", name: "Curricular Aspects", weight: "150", grade: "A+" },
  { num: "2", name: "Teaching-Learning & Evaluation", weight: "300", grade: "A+" },
  { num: "3", name: "Research, Innovations & Extension", weight: "150", grade: "A" },
  { num: "4", name: "Infrastructure & Learning Resources", weight: "100", grade: "A+" },
  { num: "5", name: "Student Support & Progression", weight: "100", grade: "A+" },
  { num: "6", name: "Governance, Leadership & Management", weight: "100", grade: "A+" },
  { num: "7", name: "Institutional Values & Best Practices", weight: "100", grade: "A+" },
];

export default function NAACPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] via-[#7C3AED]/60 to-[#E53935]/60 py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Star size={16} /> National Assessment & Accreditation
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">NAAC A+ Grade</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              NNRG has been accredited with the prestigious A+ Grade by NAAC (National Assessment and Accreditation Council), recognizing our commitment to quality education.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "NAAC Grade", value: "A+", color: "border-green-500" },
            { label: "CGPA", value: "3.28/4.0", color: "border-brand-blue" },
            { label: "Accreditation Cycle", value: "2nd Cycle", color: "border-brand-purple" },
            { label: "Valid Till", value: "2026", color: "border-brand-orange" },
          ].map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-white rounded-2xl shadow-xl p-6 text-center border-t-4 ${s.color}`}
            >
              <div className="text-2xl font-black text-gray-900">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About NAAC */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-md p-8 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Our NAAC Accreditation</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            NNRG has been awarded the prestigious A+ Grade by the National Assessment and Accreditation Council (NAAC), 
            an autonomous body established by UGC. This recognition places NNRG among the top-quality higher education 
            institutions in India.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The NAAC accreditation is a comprehensive assessment of the institution's quality across seven criteria covering 
            curricular aspects, teaching-learning, research, infrastructure, student support, governance, and institutional values. 
            NNRG's A+ grade reflects our consistent excellence across all these dimensions.
          </p>
        </div>

        {/* Criteria Table */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Assessment Criteria Performance</h2>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-10">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-brand-purple to-brand-blue text-white">
                <th className="px-6 py-4 text-left font-semibold">Criterion</th>
                <th className="px-6 py-4 text-left font-semibold">Assessment Area</th>
                <th className="px-6 py-4 text-center font-semibold">Weightage</th>
                <th className="px-6 py-4 text-center font-semibold">Grade</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-6 py-4 font-bold text-brand-purple">C-{row.num}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{row.name}</td>
                  <td className="px-6 py-4 text-center text-gray-600">{row.weight} marks</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.grade === "A+" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                      {row.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Documents */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">NAAC Documents</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {["NAAC Certificate (A+ Grade)", "Self Study Report (SSR)", "NAAC Peer Team Report", "IQAC Annual Report", "Best Practices Document", "Institutional Distinctiveness"].map((doc, i) => (
            <a key={i} href="https://www.nnrg.edu.in" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-purple/30 transition-all group">
              <div className="flex items-center gap-3">
                <Download size={16} className="text-brand-purple" />
                <span className="font-medium text-gray-800 text-sm group-hover:text-brand-purple transition-colors">{doc}</span>
              </div>
              <ExternalLink size={14} className="text-gray-300 group-hover:text-brand-purple" />
            </a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="https://www.naac.gov.in" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-purple text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors">
            Visit NAAC Official Website <ExternalLink size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
