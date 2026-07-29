"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, Target, Star, Award, Lightbulb, BookOpen, Users, Globe } from "lucide-react";

const values = [
  { icon: Star, title: "Excellence", desc: "Striving for the highest standards in education, research, and service to society.", color: "text-brand-blue", bg: "bg-brand-blue/10" },
  { icon: Lightbulb, title: "Innovation", desc: "Encouraging creative thinking, problem solving, and technological advancement.", color: "text-brand-purple", bg: "bg-brand-purple/10" },
  { icon: Users, title: "Integrity", desc: "Upholding ethical values, transparency, and honesty in all activities.", color: "text-brand-red", bg: "bg-brand-red/10" },
  { icon: Globe, title: "Inclusivity", desc: "Providing equal opportunities to every student regardless of background.", color: "text-brand-orange", bg: "bg-brand-orange/10" },
  { icon: BookOpen, title: "Knowledge", desc: "Promoting a culture of continuous learning and intellectual curiosity.", color: "text-brand-blue", bg: "bg-brand-blue/10" },
  { icon: Award, title: "Leadership", desc: "Developing future leaders who make a positive impact on society.", color: "text-brand-purple", bg: "bg-brand-purple/10" },
];

const peos = [
  "Graduates will have the ability to apply their knowledge of mathematics, science, and engineering to solve complex engineering problems.",
  "Graduates will demonstrate competency in their chosen career through continuous professional development and lifelong learning.",
  "Graduates will effectively communicate ideas and work collaboratively in multidisciplinary teams.",
  "Graduates will exhibit professional, ethical, and societal responsibility in their engineering practice.",
  "Graduates will be capable of entrepreneurial and innovative thinking that contributes to economic growth.",
];

export default function VisionMissionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] via-[#1E88E5]/90 to-[#7C3AED] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Star size={16} /> Our Guiding Philosophy
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Vision, Mission & Core Values
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              The foundation upon which NNRG builds excellence — guiding every decision, every program, and every interaction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="max-w-6xl mx-auto px-6 -mt-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="bg-white rounded-3xl p-10 shadow-2xl border-t-4 border-brand-blue"
          >
            <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center mb-6">
              <Eye className="text-brand-blue" size={28} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              To be a globally recognized institution of excellence, producing innovative, ethical, and socially responsible professionals who contribute significantly to the advancement of technology, business, and society.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="bg-white rounded-3xl p-10 shadow-2xl border-t-4 border-brand-purple"
          >
            <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center mb-6">
              <Target className="text-brand-purple" size={28} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <ul className="space-y-3">
              {[
                "To impart quality technical and management education through innovative teaching-learning methods.",
                "To promote research, innovation, and entrepreneurship for societal development.",
                "To establish strong industry-academia linkages for enhanced employability.",
                "To inculcate ethical values, leadership skills, and a spirit of lifelong learning.",
                "To create an inclusive, safe, and inspiring learning environment.",
              ].map((m, i) => (
                <li key={i} className="flex gap-3 text-gray-600">
                  <span className="w-6 h-6 rounded-full bg-brand-purple/20 text-brand-purple font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Core Values & HALLMARKS</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">The principles that define who we are and how we operate every day.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className={`w-12 h-12 rounded-xl ${v.bg} flex items-center justify-center mb-5`}>
                <v.icon className={v.color} size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
              <p className="text-gray-500 leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PEOs */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Program Educational Objectives (PEOs)</h2>
            <p className="text-gray-500">Long-term goals that our graduates are expected to achieve after graduation.</p>
          </div>
          <div className="space-y-4">
            {peos.map((peo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  PEO{i + 1}
                </div>
                <p className="text-gray-700 leading-relaxed">{peo}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
