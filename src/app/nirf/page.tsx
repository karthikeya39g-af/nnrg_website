"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, ExternalLink, Download, TrendingUp, Award } from "lucide-react";

const nirfCategories = [
  { name: "Overall", icon: "🏛️", rank: "501-600", year: "2024" },
  { name: "Engineering", icon: "⚙️", rank: "201-250", year: "2024" },
  { name: "Pharmacy", icon: "💊", rank: "101-150", year: "2024" },
  { name: "Management (MBA)", icon: "📊", rank: "201-250", year: "2024" },
];

const nirfYears = [
  { year: "2024", overall: "501-600", engineering: "201-250", pharmacy: "101-150", mba: "201-250" },
  { year: "2023", overall: "601-700", engineering: "251-300", pharmacy: "151-200", mba: "251-300" },
  { year: "2022", overall: "701-800", engineering: "301-350", pharmacy: "201-250", mba: "301-350" },
  { year: "2021", overall: "801+", engineering: "351-400", pharmacy: "201-250", mba: "351-400" },
];

const nirfParams = [
  { param: "Teaching, Learning & Resources", weight: "30%", desc: "Faculty strength, student-faculty ratio, graduation rate, expenditure per student" },
  { param: "Research and Professional Practice", weight: "30%", desc: "Publications, patents, funded research projects, consultancy revenue" },
  { param: "Graduation Outcomes", weight: "20%", desc: "PhD students, placements, median salary, higher studies" },
  { param: "Outreach and Inclusivity", weight: "10%", desc: "Economically/geographically challenged students, women, PwD students" },
  { param: "Perception", weight: "10%", desc: "Academic peer perception, employer perception" },
];

export default function NIRFPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] to-[#7C3AED] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <BarChart3 size={16} /> National Institutional Ranking
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">NIRF Rankings</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              NNRG participates in the National Institutional Ranking Framework (NIRF) — a ranking methodology adopted by the Ministry of Education, Government of India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Current Rankings */}
      <section className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {nirfCategories.map((cat, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-6 text-center border-t-4 border-brand-purple"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="text-xl font-black text-gray-900">{cat.rank}</div>
              <div className="text-brand-purple font-semibold text-sm">{cat.name}</div>
              <div className="text-gray-400 text-xs mt-1">NIRF {cat.year}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About NIRF */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">What is NIRF?</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The National Institutional Ranking Framework (NIRF) was approved by the Ministry of Human Resource Development (now Ministry of Education) and launched by the Honourable Minister of Human Resource Development on 29th September 2015.
            </p>
            <p className="text-gray-600 leading-relaxed">
              This framework outlines a methodology to rank institutions across the country. The parameters broadly cover "Teaching, Learning & Resources," "Research and Professional Practices," "Graduation Outcomes," "Outreach and Inclusivity," and "Perception."
            </p>
          </div>
          <div className="space-y-3">
            {nirfParams.map((p, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-4 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center flex-shrink-0 font-bold text-brand-purple text-sm">
                  {p.weight}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{p.param}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Rankings */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="text-brand-blue" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">Year-wise NIRF Rankings</h2>
          </div>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-brand-purple to-brand-blue text-white">
                  <th className="px-6 py-4 text-left font-semibold">Year</th>
                  <th className="px-6 py-4 text-center font-semibold">Overall</th>
                  <th className="px-6 py-4 text-center font-semibold">Engineering</th>
                  <th className="px-6 py-4 text-center font-semibold">Pharmacy</th>
                  <th className="px-6 py-4 text-center font-semibold">MBA</th>
                </tr>
              </thead>
              <tbody>
                {nirfYears.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-6 py-4 font-bold text-gray-900">{row.year}</td>
                    <td className="px-6 py-4 text-center text-gray-700">{row.overall}</td>
                    <td className="px-6 py-4 text-center font-semibold text-brand-blue">{row.engineering}</td>
                    <td className="px-6 py-4 text-center text-gray-700">{row.pharmacy}</td>
                    <td className="px-6 py-4 text-center text-gray-700">{row.mba}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">NIRF Reports & Downloads</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {["NIRF 2024 — Overall", "NIRF 2024 — Engineering", "NIRF 2024 — Pharmacy", "NIRF 2023 — Overall", "NIRF 2023 — Engineering", "NIRF 2022 — Overall"].map((doc, i) => (
            <a key={i}
              href="https://www.nnrg.edu.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-purple/30 transition-all group"
            >
              <div className="flex items-center gap-3">
                <Award size={16} className="text-brand-purple" />
                <span className="font-medium text-gray-800 text-sm group-hover:text-brand-purple transition-colors">{doc}</span>
              </div>
              <Download size={14} className="text-gray-300 group-hover:text-brand-purple transition-colors" />
            </a>
          ))}
        </div>
        <div className="text-center mt-8">
          <a href="https://www.nirfindia.org" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-purple text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors">
            Visit NIRF Official Website <ExternalLink size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
