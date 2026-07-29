"use client";

import React from "react";
import { motion } from "framer-motion";
import { placementRecords, topRecruiters } from "@/data/placements";
import { TrendingUp, Building, Award } from "lucide-react";

export default function PlacementRecordsPage() {
  return (
    <div className="min-h-screen bg-[#fafafc]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] to-[#1E88E5] py-20 px-6">
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Placement Records</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">A track record of consistent excellence in student placements across all programs.</p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: TrendingUp, label: "Best Year", value: "2023-24", sub: "320 students placed", color: "text-brand-blue" },
            { icon: Award, label: "Highest Package Ever", value: "24 LPA", sub: "Top 5 students", color: "text-brand-purple" },
            { icon: Building, label: "Total Companies", value: "150+", sub: "Across all years", color: "text-brand-red" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 text-center">
              <s.icon className={`${s.color} mx-auto mb-3`} size={32} />
              <div className="text-2xl font-black text-gray-900">{s.value}</div>
              <div className="text-brand-blue font-semibold text-sm">{s.label}</div>
              <div className="text-gray-400 text-xs mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Year-wise Summary</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-brand-blue to-brand-purple text-white">
                <th className="px-6 py-4 text-left font-semibold">Year</th>
                <th className="px-6 py-4 text-center font-semibold">Placed</th>
                <th className="px-6 py-4 text-center font-semibold">Companies</th>
                <th className="px-6 py-4 text-center font-semibold">Highest</th>
                <th className="px-6 py-4 text-center font-semibold">Average</th>
              </tr>
            </thead>
            <tbody>
              {placementRecords.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-6 py-4 font-semibold text-gray-900">{row.year}</td>
                  <td className="px-6 py-4 text-center font-bold text-brand-blue text-lg">{row.placed}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{row.companies}</td>
                  <td className="px-6 py-4 text-center font-bold text-green-600">{row.highest}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{row.average}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">All Recruiters</h2>
        <div className="flex flex-wrap gap-3">
          {topRecruiters.map((c, i) => (
            <span key={i} className="px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-100 text-sm font-medium text-gray-700">
              {c}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
