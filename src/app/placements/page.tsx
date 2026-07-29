"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { placementStats, topRecruiters, placementRecords, placementTeam } from "@/data/placements";
import { ChevronRight, Briefcase, TrendingUp, Building, Users, Mail, Phone } from "lucide-react";

export default function PlacementsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1a2b4c] to-[#7C3AED] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Briefcase size={16} /> Career Opportunities
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Placements</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Your career journey begins at NNRG. Our dedicated Training & Placement Cell connects students with top companies nationwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {placementStats.map((stat, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-6 text-center border-t-4 border-brand-blue"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-black text-gray-900">{stat.value}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Placement Cell */}
      <section id="cell" className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">Training & Placement Cell</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The Training and Placement Cell at NNRG is dedicated to bridging the gap between academia and industry. We work tirelessly to prepare students for successful careers through comprehensive training programs, soft skills development, and industry interactions.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our placement cell has established strong relationships with leading companies across various sectors — IT, core engineering, pharma, finance, and management — ensuring our students have access to diverse career opportunities.
            </p>
            <ul className="space-y-3">
              {[
                "Pre-placement training & aptitude development",
                "Mock interviews and GD sessions",
                "Resume building workshops",
                "Industry expert talks and mentoring",
                "Online technical assessments preparation",
                "Campus drives by top recruiters",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                  <div className="w-5 h-5 rounded-full bg-brand-blue/20 text-brand-blue flex items-center justify-center flex-shrink-0">
                    <ChevronRight size={12} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-brand-blue/10 to-brand-purple/10 rounded-3xl p-8">
            <div className="text-center text-6xl mb-6">🏢</div>
            <div className="space-y-4">
              {[
                { label: "Training Sessions / Year", value: "50+" },
                { label: "Industry Expert Lectures", value: "30+" },
                { label: "Mock Interview Rounds", value: "10+" },
                { label: "Placement Drive Days", value: "100+" },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between bg-white rounded-xl px-5 py-3 shadow-sm">
                  <span className="text-gray-600 text-sm">{s.label}</span>
                  <span className="font-bold text-brand-blue">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Placement Records */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Year-wise Placement Records</h2>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-brand-blue to-brand-purple text-white">
                  <th className="px-6 py-4 text-left font-semibold">Academic Year</th>
                  <th className="px-6 py-4 text-center font-semibold">Students Placed</th>
                  <th className="px-6 py-4 text-center font-semibold">Companies</th>
                  <th className="px-6 py-4 text-center font-semibold">Highest Package</th>
                  <th className="px-6 py-4 text-center font-semibold">Average Package</th>
                </tr>
              </thead>
              <tbody>
                {placementRecords.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-6 py-4 font-semibold text-gray-900">{row.year}</td>
                    <td className="px-6 py-4 text-center font-bold text-brand-blue">{row.placed}</td>
                    <td className="px-6 py-4 text-center text-gray-700">{row.companies}</td>
                    <td className="px-6 py-4 text-center font-bold text-green-600">{row.highest}</td>
                    <td className="px-6 py-4 text-center text-gray-700">{row.average}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-6">
            <Link href="/placements/records" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
              View Detailed Records <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Top Recruiters */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Recruiters</h2>
          <p className="text-gray-500">Trusted by India's top companies across sectors</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {topRecruiters.map((company, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="px-5 py-2.5 bg-white rounded-xl shadow-sm border border-gray-100 font-medium text-gray-700 hover:shadow-md hover:border-brand-blue/30 hover:text-brand-blue transition-all cursor-default"
            >
              {company}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Placement Team */}
      <section id="team" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Training & Placement Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {placementTeam.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-3xl mx-auto mb-4">
                  👤
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-brand-blue text-sm font-medium mb-1">{member.designation}</p>
                <p className="text-gray-400 text-xs mb-4">{member.qualification}</p>
                <div className="space-y-2">
                  <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-xs text-gray-500 hover:text-brand-blue transition-colors justify-center">
                    <Mail size={12} /> {member.email}
                  </a>
                  <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-xs text-gray-500 hover:text-brand-blue transition-colors justify-center">
                    <Phone size={12} /> {member.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Internships CTA */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-[#1a2b4c] to-[#7C3AED] rounded-3xl p-10 text-center text-white">
          <TrendingUp size={48} className="mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl font-bold mb-3">Internship Opportunities</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            NNRG facilitates internships with leading companies, giving students real-world experience before their final placements.
          </p>
          <Link href="/placements/internships"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-brand-blue rounded-xl font-bold hover:bg-gray-100 transition-colors">
            Explore Internships <ChevronRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
