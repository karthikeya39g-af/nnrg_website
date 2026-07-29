"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, ClipboardList, IndianRupee, Calendar, BookMarked, Users, FileText, ChevronRight, Map } from "lucide-react";
import Link from "next/link";

const programs = [
  { name: "B.Tech Programs", count: "9 Specializations", icon: "🎓", color: "from-blue-500 to-indigo-600" },
  { name: "B.Pharm", count: "60 Seats", icon: "💊", color: "from-green-500 to-teal-600" },
  { name: "MBA", count: "60 Seats", icon: "📊", color: "from-purple-500 to-pink-600" },
];

const feeStructure = [
  { program: "B.Tech (Engineering)", fee: "₹ 1,15,000 / Year", category: "Convener" },
  { program: "B.Tech (Engineering)", fee: "₹ 1,35,000 / Year", category: "B-Category" },
  { program: "B.Pharm", fee: "₹ 47,000 / Year", category: "Convener" },
  { program: "MBA", fee: "₹ 55,000 / Year", category: "Convener" },
];

const admissionSteps = [
  { step: "01", title: "Eligibility Check", desc: "Verify eligibility criteria for your chosen program (10+2 with relevant subjects)." },
  { step: "02", title: "Entrance Exam", desc: "Appear for EAPCET / ICET / TS POLYCET or other relevant entrance examinations." },
  { step: "03", title: "Counseling", desc: "Participate in state-level counseling conducted by TSCHE / TSBSCHE." },
  { step: "04", title: "Seat Allotment", desc: "Accept your allotted seat and pay the required fees online." },
  { step: "05", title: "Document Verification", desc: "Report to the institution with original certificates for document verification." },
  { step: "06", title: "Enrollment", desc: "Complete enrollment formalities and receive your student ID card." },
];

const committees = [
  { name: "Anti-Ragging Committee", icon: "🛡️" },
  { name: "Internal Complaints Committee", icon: "⚖️" },
  { name: "SC/ST Cell", icon: "🤝" },
  { name: "Student Grievance Redressal Cell", icon: "📋" },
  { name: "Academic Council", icon: "🏛️" },
  { name: "Board of Studies", icon: "📚" },
  { name: "Research & Development Cell", icon: "🔬" },
  { name: "Women Cell", icon: "👩‍🎓" },
];

export default function AcademicsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] via-indigo-800 to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <BookOpen size={16} /> Academic Excellence
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Academics</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Comprehensive academic programs designed to build competence, character, and career readiness.
            </p>
          </motion.div>
        </div>
        {/* Quick nav */}
        <div className="relative max-w-4xl mx-auto mt-10 flex flex-wrap justify-center gap-3">
          {[
            { label: "Courses", href: "#courses" },
            { label: "Admission", href: "#admission" },
            { label: "Fee Structure", href: "#fees" },
            { label: "Calendars", href: "#calendars" },
            { label: "Exam Cell", href: "/academics/exam-cell" },
            { label: "Regulations", href: "/academics/regulations" },
            { label: "Curriculum Roadmap", href: "/curriculum" },
          ].map((item) => (
            <a key={item.label} href={item.href} className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white text-sm font-medium transition-colors">
              {item.label}
            </a>
          ))}
        </div>
      </section>

      {/* Courses Offered */}
      <section id="courses" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Courses Offered</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">NNRG offers undergraduate and postgraduate programs across three schools of study.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {programs.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden shadow-md">
              <div className={`bg-gradient-to-br ${p.color} p-8 text-center text-white`}>
                <div className="text-4xl mb-3">{p.icon}</div>
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="text-white/80 mt-1">{p.count}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center">
          <Link href="/programs" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
            View All Programs <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* Admission Process */}
      <section id="admission" className="bg-gray-50 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Admission Process</h2>
            <p className="text-gray-500">Follow these simple steps to secure your seat at NNRG.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {admissionSteps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-4xl font-black text-brand-blue/20 mb-3">{step.step}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="https://www.nnrg.edu.in/admission-process.php" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-purple text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors">
              Full Admission Guidelines <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section id="fees" className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Fee Structure 2026-27</h2>
          <p className="text-gray-500">Indicative fee structure — subject to TSFRC revision.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-brand-blue to-brand-purple text-white">
                <th className="px-6 py-4 text-left font-semibold">Program</th>
                <th className="px-6 py-4 text-left font-semibold">Category</th>
                <th className="px-6 py-4 text-left font-semibold">Annual Fee</th>
              </tr>
            </thead>
            <tbody>
              {feeStructure.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-6 py-4 font-medium text-gray-800">{row.program}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.category === "Convener" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
                      {row.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">{row.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-6 py-4 bg-amber-50 border-t border-amber-100">
            <p className="text-amber-700 text-sm">
              * Fees are subject to revision by the Telangana State Fee Regulatory Committee. Scholarship schemes available for eligible students.
            </p>
          </div>
        </div>
      </section>

      {/* Academic Calendars */}
      <section id="calendars" className="bg-gradient-to-br from-[#1a2b4c] to-[#1E88E5] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Calendar className="text-white/60 mx-auto mb-4" size={48} />
          <h2 className="text-3xl font-bold text-white mb-4">Academic Calendars</h2>
          <p className="text-white/80 mb-8">Download the academic calendar for B.Tech & B.Pharmacy programs 2025-26.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {["B.Tech Academic Calendar 2025-26", "B.Pharm Academic Calendar 2025-26", "MBA Academic Calendar 2025-26", "Examination Schedule 2025-26"].map((cal) => (
              <a key={cal} href="https://www.nnrg.edu.in/academic-calendars.php" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl px-6 py-4 text-white font-medium transition-colors">
                <span>{cal}</span>
                <ChevronRight size={18} className="text-white/60" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/academics/exam-cell" className="group flex items-center gap-5 bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl hover:border-brand-blue/30 transition-all">
          <div className="w-14 h-14 rounded-xl bg-brand-blue/10 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
            <ClipboardList className="text-brand-blue group-hover:text-white" size={26} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg group-hover:text-brand-blue transition-colors">Examination Cell</h3>
            <p className="text-gray-500 text-sm">Time tables, results, downloads</p>
          </div>
          <ChevronRight size={20} className="ml-auto text-gray-300 group-hover:text-brand-blue" />
        </Link>
        <Link href="/academics/regulations" className="group flex items-center gap-5 bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl hover:border-brand-purple/30 transition-all">
          <div className="w-14 h-14 rounded-xl bg-brand-purple/10 flex items-center justify-center group-hover:bg-brand-purple group-hover:text-white transition-colors">
            <FileText className="text-brand-purple group-hover:text-white" size={26} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg group-hover:text-brand-purple transition-colors">Academic Regulations</h3>
            <p className="text-gray-500 text-sm">R22, R25 regulations & rules</p>
          </div>
          <ChevronRight size={20} className="ml-auto text-gray-300 group-hover:text-brand-purple" />
        </Link>
        <Link href="/curriculum" className="group flex items-center gap-5 bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl hover:border-indigo-400/40 transition-all">
          <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
            <Map className="text-indigo-600 group-hover:text-white" size={26} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors">Curriculum Roadmap</h3>
            <p className="text-gray-500 text-sm">4-year learning journey & subjects</p>
          </div>
          <ChevronRight size={20} className="ml-auto text-gray-300 group-hover:text-indigo-600" />
        </Link>
      </section>

      {/* Curriculum Teaser Banner */}
      <section className="max-w-6xl mx-auto px-6 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 p-10 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="relative flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-semibold mb-4">
              🗺️ Interactive Learning Map
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3">4-Year Curriculum Roadmap</h3>
            <p className="text-indigo-200 leading-relaxed mb-6 max-w-xl">
              Explore the complete semester-wise curriculum — from Programming Fundamentals in Year 1 to AI, Big Data, and your capstone project in Year 4. Includes career mapping, electives, and skill progression.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Python', 'Machine Learning', 'Big Data', 'Deep Learning', 'Cloud', 'NLP'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-indigo-100 text-xs font-medium">{tag}</span>
              ))}
            </div>
          </div>
          <div className="relative flex-shrink-0">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-900 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-colors shadow-xl"
            >
              Explore Roadmap <ChevronRight size={20} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Committees */}
      <section id="committees" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Committees & Cells</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {committees.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-2xl mb-2">{c.icon}</div>
                <p className="font-medium text-gray-800 text-sm">{c.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
