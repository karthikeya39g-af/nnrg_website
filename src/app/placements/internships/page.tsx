"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, CheckCircle, Building, Clock, ChevronRight } from "lucide-react";

const internshipTypes = [
  { title: "Summer Internship", duration: "6-8 weeks", timing: "May – July", desc: "Hands-on industry experience during summer break. Students work on real projects under expert supervision.", icon: "☀️" },
  { title: "Winter Internship", duration: "4-6 weeks", timing: "December – January", desc: "Short-term internship opportunities during winter vacation for practical learning.", icon: "❄️" },
  { title: "Industrial Training", duration: "4-6 months", timing: "7th/8th Semester", desc: "Mandatory industrial training in 3rd/4th year as part of academic curriculum.", icon: "🏭" },
  { title: "Research Internship", duration: "Variable", timing: "Any Semester", desc: "Research-oriented internships at IITs, NITs, and research labs under IIIC coordination.", icon: "🔬" },
];

const companies = ["TCS", "Infosys", "Wipro", "HCL", "Cognizant", "Capgemini", "Tech Mahindra", "Amazon", "IBM", "Zoho", "Deloitte", "NTT Data"];

export default function InternshipsPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] via-[#7C3AED]/70 to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Briefcase size={16} /> Real-World Experience
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Internship Programs</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              NNRG facilitates internship opportunities that give students practical experience, industry exposure, and a competitive edge in placements.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Types of Internships</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {internshipTypes.map((type, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-md border border-gray-100 p-7">
              <div className="text-3xl mb-4">{type.icon}</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{type.title}</h3>
              <div className="flex items-center gap-4 mb-3">
                <span className="flex items-center gap-1.5 text-brand-blue text-sm font-medium">
                  <Clock size={14} /> {type.duration}
                </span>
                <span className="flex items-center gap-1.5 text-gray-500 text-sm">
                  <CheckCircle size={14} /> {type.timing}
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{type.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Apply</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { step: "1", title: "Register with T&P Cell", desc: "Visit the Training & Placement Cell and register your details with the coordinator." },
              { step: "2", title: "Attend Pre-placement Training", desc: "Complete mandatory aptitude, technical, and communication training modules." },
              { step: "3", title: "Apply for Internships", desc: "Browse available internship opportunities and submit applications through the portal." },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-4xl font-black text-brand-blue/20 mb-3">{s.step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Companies Offering Internships</h2>
        <div className="flex flex-wrap gap-3">
          {companies.map((c, i) => (
            <span key={i} className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-gray-100 font-medium text-gray-700 text-sm">
              <Building size={14} className="text-brand-blue" /> {c}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
