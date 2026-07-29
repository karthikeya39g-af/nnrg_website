"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle, ExternalLink, Download } from "lucide-react";

const accreditedPrograms = [
  { program: "Computer Science & Engineering", cycle: "3rd Cycle", validity: "2022–2025", status: "Accredited" },
  { program: "CSE (AI & ML)", cycle: "1st Cycle", validity: "2023–2026", status: "Accredited" },
  { program: "Electronics & Communication Engg.", cycle: "3rd Cycle", validity: "2022–2025", status: "Accredited" },
  { program: "Mechanical Engineering", cycle: "2nd Cycle", validity: "2021–2024", status: "Accredited" },
  { program: "Electrical & Electronics Engg.", cycle: "2nd Cycle", validity: "2021–2024", status: "Accredited" },
  { program: "Civil Engineering", cycle: "2nd Cycle", validity: "2021–2024", status: "Accredited" },
];

export default function NBAPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Award size={16} /> Accreditation
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">NBA Accreditation</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              National Board of Accreditation (NBA) certifies the quality of technical programs at NNRG, ensuring graduates are equipped to meet global engineering standards.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "NBA Accredited Programs", value: "6", icon: "🏆" },
            { label: "Accreditation Body", value: "NBA, India", icon: "🏛️" },
            { label: "Active Since", value: "2015", icon: "📅" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-2xl font-black text-brand-blue">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">NBA Accredited Programs</h2>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-10">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-brand-blue to-brand-purple text-white">
                <th className="px-6 py-4 text-left font-semibold">Program</th>
                <th className="px-6 py-4 text-center font-semibold">Cycle</th>
                <th className="px-6 py-4 text-center font-semibold">Validity</th>
                <th className="px-6 py-4 text-center font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {accreditedPrograms.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-6 py-4 font-medium text-gray-800">{row.program}</td>
                  <td className="px-6 py-4 text-center text-gray-600">{row.cycle}</td>
                  <td className="px-6 py-4 text-center text-gray-600">{row.validity}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="flex items-center justify-center gap-1.5 text-green-700 font-semibold text-sm">
                      <CheckCircle size={14} /> {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {["NBA Certificate 2024", "SAR Report", "PO/PSO Attainment Report", "NBA Compliance Documents"].map((doc, i) => (
            <a key={i} href="https://www.nnrg.edu.in" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-blue/30 transition-all group">
              <div className="flex items-center gap-3">
                <Download size={16} className="text-brand-blue" />
                <span className="font-medium text-gray-800 text-sm group-hover:text-brand-blue transition-colors">{doc}</span>
              </div>
              <ExternalLink size={14} className="text-gray-300 group-hover:text-brand-blue" />
            </a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="https://www.nbaind.org" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
            Visit NBA Official Website <ExternalLink size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
