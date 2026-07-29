"use client";

import React from "react";
import { motion } from "framer-motion";
import { ClipboardList, Clock, Trophy, Download, ExternalLink, CheckCircle, AlertCircle } from "lucide-react";

const features = [
  { icon: Clock, title: "Schedule Management", desc: "Responsible for announcement of academic schedules and preparation of exam question papers.", color: "text-brand-blue", bg: "bg-brand-blue/10" },
  { icon: ClipboardList, title: "Examination Conduct", desc: "Conducts regular, supplementary, and backlog examinations as per JNTUH norms.", color: "text-brand-purple", bg: "bg-brand-purple/10" },
  { icon: Trophy, title: "Results Processing", desc: "Processes results and maintains academic records for all students.", color: "text-brand-red", bg: "bg-brand-red/10" },
  { icon: Download, title: "Certificate Issuance", desc: "Issues hall tickets, bonafide certificates, transcripts, and other academic documents.", color: "text-brand-orange", bg: "bg-brand-orange/10" },
];

const upcomingExams = [
  { event: "I-I Regular Exam (B.Tech)", date: "March 2026", status: "upcoming" },
  { event: "I-I Supplementary Exams", date: "June 2026", status: "upcoming" },
  { event: "II-II Regular Exam", date: "April 2026", status: "upcoming" },
  { event: "III-II Regular Exam", date: "May 2026", status: "ongoing" },
  { event: "IV-II Regular Exam", date: "May 2026", status: "ongoing" },
  { event: "B.Pharm End Semester Exams", date: "April 2026", status: "upcoming" },
];

const downloads = [
  { name: "Hall Ticket Download", url: "https://www.nnrg.edu.in" },
  { name: "Exam Time Table (I-I)", url: "https://www.nnrg.edu.in/exam-time-tables.php" },
  { name: "Exam Results Portal", url: "https://www.nnrg.edu.in/exam-results.php" },
  { name: "Application for Recounting", url: "https://www.nnrg.edu.in" },
  { name: "Application for Photocopy", url: "https://www.nnrg.edu.in" },
  { name: "Terms & Conditions", url: "https://www.nnrg.edu.in/terms-and-conditions.php" },
];

export default function ExamCellPage() {
  return (
    <div className="min-h-screen bg-[#fafafc]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] via-[#7C3AED]/80 to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <ClipboardList size={16} /> Examinations
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Examination Cell</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              The Examination Cell maintains academic integrity, manages schedules, and ensures smooth conduct of all examinations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-lg p-10 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">About the Examination Cell</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-4">
            The Exam Cell is an important part of the institution. The Exam Cell is responsible for the announcement of academic schedules, preparation of question papers, conduct of examinations, processing of results, and issuing necessary academic documents to students.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            All examinations are conducted in accordance with the rules and regulations of Jawaharlal Nehru Technological University Hyderabad (JNTUH). The cell maintains transparency, fairness, and confidentiality throughout the examination process.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid sm:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex gap-5">
            <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center flex-shrink-0`}>
              <f.icon className={f.color} size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Time Tables / Exam Schedule */}
      <section id="timetables" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Examination Schedule 2025-26</h2>
          <div className="space-y-3">
            {upcomingExams.map((exam, i) => (
              <div key={i} className="flex items-center justify-between bg-white rounded-2xl px-6 py-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4">
                  {exam.status === "ongoing" ? (
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  ) : (
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                  )}
                  <span className="font-medium text-gray-800">{exam.event}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-sm">{exam.date}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${exam.status === "ongoing" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                    {exam.status === "ongoing" ? "Ongoing" : "Upcoming"}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <a href="https://www.nnrg.edu.in/exam-time-tables.php" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
              View Full Time Table <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-brand-blue to-brand-purple rounded-3xl p-10 text-center text-white">
          <Trophy size={48} className="mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl font-bold mb-3">Check Examination Results</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">Results for all JNTUH affiliated examinations are published on the JNTUH official portal.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://www.nnrg.edu.in/exam-results.php" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand-blue rounded-xl font-bold hover:bg-gray-100 transition-colors">
              NNRG Results Portal <ExternalLink size={16} />
            </a>
            <a href="https://jntuh.ac.in" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-bold hover:bg-white/20 transition-colors">
              JNTUH Official <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Downloads & Forms</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {downloads.map((doc, i) => (
              <a key={i} href={doc.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-blue/30 transition-all group">
                <div className="flex items-center gap-3">
                  <Download size={16} className="text-brand-blue" />
                  <span className="font-medium text-gray-800 text-sm group-hover:text-brand-blue transition-colors">{doc.name}</span>
                </div>
                <ExternalLink size={14} className="text-gray-300 group-hover:text-brand-blue transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 flex flex-col md:flex-row gap-6 items-center">
          <AlertCircle className="text-brand-orange flex-shrink-0" size={36} />
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Exam Cell Contact</h3>
            <p className="text-gray-600">For exam-related queries, contact the Examination Cell at <span className="font-semibold text-brand-blue">exams@nnrg.edu.in</span> or call <span className="font-semibold">+91-8647-252366</span> during office hours (9 AM – 5 PM, Mon–Sat).</p>
          </div>
        </div>
      </section>
    </div>
  );
}
