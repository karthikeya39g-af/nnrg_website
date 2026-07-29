"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { departments } from "@/data/programs";
import { ChevronRight, Users, Calendar } from "lucide-react";

const engineeringDepts = departments.filter((d) => d.school === "engineering");
const pharmacyDepts = departments.filter((d) => d.school === "pharmacy");
const managementDepts = departments.filter((d) => d.school === "management");

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1a2b4c] to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              🎓 Academic Programs
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Our Programs</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              NNRG offers world-class programs across three schools — Engineering, Pharmacy, and Management — designed to build industry-ready professionals.
            </p>
          </motion.div>
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto">
            {[{ label: "Programs", value: "11+" }, { label: "Total Intake", value: "1800+" }, { label: "Years of Excellence", value: "17+" }].map((s) => (
              <div key={s.label} className="bg-white/10 border border-white/20 rounded-2xl p-4 text-white">
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-xs text-white/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School of Engineering */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-2xl">🏛️</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">School of Engineering</h2>
            <p className="text-gray-500">B.Tech — 4 Year Undergraduate Programs</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {engineeringDepts.map((dept, i) => (
            <motion.div key={dept.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <Link href={`/programs/${dept.slug}`}
                className="group block bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`bg-gradient-to-br ${dept.color} p-6`}>
                  <div className="text-3xl mb-2">{dept.icon}</div>
                  <h3 className="text-lg font-bold text-white">{dept.name}</h3>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    {dept.intake > 0 && (
                      <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                        <Users size={14} />
                        <span>{dept.intake} seats</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                      <Calendar size={14} />
                      <span>Est. {dept.established}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{dept.description}</p>
                  <div className="flex items-center gap-1 text-brand-blue font-semibold text-sm group-hover:gap-2 transition-all">
                    Explore Department <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* School of Pharmacy */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl">💊</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">School of Pharmacy</h2>
              <p className="text-gray-500">B.Pharm — 4 Year Undergraduate Program | PCI Approved</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {pharmacyDepts.map((dept, i) => (
              <Link key={dept.slug} href={`/programs/${dept.slug}`}
                className="group flex gap-5 bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {dept.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{dept.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{dept.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span><Users size={12} className="inline mr-1" />{dept.intake} seats</span>
                    <span><Calendar size={12} className="inline mr-1" />Est. {dept.established}</span>
                  </div>
                </div>
                <ChevronRight size={20} className="ml-auto text-gray-300 group-hover:text-brand-blue transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* School of Management */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-2xl">🎯</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">School of Management Sciences</h2>
            <p className="text-gray-500">MBA — 2 Year Postgraduate Program | AICTE Approved</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {managementDepts.map((dept) => (
            <Link key={dept.slug} href={`/programs/${dept.slug}`}
              className="group flex gap-5 bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                {dept.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{dept.name}</h3>
                <p className="text-gray-500 text-sm mb-3 line-clamp-2">{dept.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span><Users size={12} className="inline mr-1" />{dept.intake} seats</span>
                  <span><Calendar size={12} className="inline mr-1" />Est. {dept.established}</span>
                </div>
              </div>
              <ChevronRight size={20} className="ml-auto text-gray-300 group-hover:text-brand-blue transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#1a2b4c] to-[#7C3AED] py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to Join NNRG?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">Apply now for the academic year 2026-27. Limited seats available.</p>
        <a href="https://www.nnrg.edu.in/admission-process.php" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-blue rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl">
          Apply Now <ChevronRight size={20} />
        </a>
      </section>
    </div>
  );
}
