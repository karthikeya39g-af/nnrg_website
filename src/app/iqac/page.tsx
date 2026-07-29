"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, CheckCircle, FileText, Target, BarChart3, ExternalLink } from "lucide-react";

const aqarData = [
  { year: "2023-24", status: "Submitted", highlights: "NAAC A+ reaccreditation, NBA for 6 programs" },
  { year: "2022-23", status: "Submitted", highlights: "25 publications, 3 patents, 320 placements" },
  { year: "2021-22", status: "Submitted", highlights: "IIC star rating, 15 MoUs signed" },
  { year: "2020-21", status: "Submitted", highlights: "Online learning infrastructure upgrade" },
];

const initiatives = [
  { icon: "📚", title: "Academic Reforms", desc: "Updated curricula, new electives, outcome-based education framework" },
  { icon: "🔬", title: "Research Promotion", desc: "Funded research projects, publication incentives, research seed funding" },
  { icon: "🌐", title: "Student Development", desc: "Skill development programs, MOOCs, certification courses" },
  { icon: "🏭", title: "Industry Linkages", desc: "MoUs, internships, expert lectures, collaborative projects" },
  { icon: "🌿", title: "Green Campus", desc: "Solar energy, water conservation, plastic-free campus initiatives" },
  { icon: "♿", title: "Inclusivity", desc: "Ramp access, special support for differently-abled students" },
];

export default function IQACPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] via-[#0f4c81] to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Shield size={16} /> Quality Assurance
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">IQAC</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Internal Quality Assurance Cell — sustaining and enhancing quality culture at NNRG through continuous improvement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">About IQAC</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The Internal Quality Assurance Cell (IQAC) was established at NNRG in compliance with the NAAC guidelines. IQAC is the primary quality assurance mechanism and is responsible for channelizing all efforts and measures of the institution towards promoting holistic academic excellence.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              IQAC works as an internal vehicle of quality assurance to promote measures for institutional functioning towards quality enhancement through internalization of quality culture and institutionalization of best practices.
            </p>
            <div className="space-y-3">
              {["Developing quality benchmarks for academic activities", "Disseminating information on quality parameters", "Documentation of academic and administrative activities", "Preparation of AQAR report every year", "Organizing quality improvement programs for faculty"].map((pt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-brand-blue mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{pt}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: "NAAC Grade", value: "A+", color: "bg-green-500" },
              { label: "CGPA (NAAC)", value: "3.28 / 4.0", color: "bg-brand-blue" },
              { label: "NBA Accredited Programs", value: "6 Programs", color: "bg-brand-purple" },
              { label: "NIRF Ranking Band", value: "501-600", color: "bg-brand-orange" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex items-center gap-5">
                <div className={`w-3 h-12 rounded-full ${item.color}`} />
                <div>
                  <p className="text-gray-500 text-sm">{item.label}</p>
                  <p className="font-bold text-gray-900 text-xl">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-md border-t-4 border-brand-blue">
            <Target className="text-brand-blue mb-4" size={28} />
            <h2 className="text-xl font-bold text-gray-900 mb-4">IQAC Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To make quality the defining element of higher education at NNRG by creating a quality culture that is internal, internalized, and institutionalized.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-md border-t-4 border-brand-purple">
            <BarChart3 className="text-brand-purple mb-4" size={28} />
            <h2 className="text-xl font-bold text-gray-900 mb-4">IQAC Mission</h2>
            <ul className="space-y-3">
              {["To promote quality consciousness among stakeholders", "To develop mechanisms for conscious and consistent improvement in academic and administrative performance", "To prepare a resilient and dynamic quality assurance system"].map((m, i) => (
                <li key={i} className="text-gray-600 text-sm flex gap-2">
                  <span className="text-brand-purple font-bold">•</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* AQAR Data */}
      <section id="aqar" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Annual Quality Assurance Reports (AQAR)</h2>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-brand-blue to-brand-purple text-white">
                <th className="px-6 py-4 text-left font-semibold">Academic Year</th>
                <th className="px-6 py-4 text-left font-semibold">Key Highlights</th>
                <th className="px-6 py-4 text-center font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Download</th>
              </tr>
            </thead>
            <tbody>
              {aqarData.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-6 py-4 font-semibold text-gray-900">{row.year}</td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{row.highlights}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">{row.status}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <a href="https://www.nnrg.edu.in/iqac-aqar.php" target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand-blue text-sm font-medium hover:underline">
                      <FileText size={14} /> PDF
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Initiatives */}
      <section id="initiations" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Quality Initiatives</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {initiatives.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Link */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <a href="https://www.nnrg.edu.in/iqac.php" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-brand-blue text-white rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg">
          Visit IQAC Official Page <ExternalLink size={18} />
        </a>
      </section>
    </div>
  );
}
