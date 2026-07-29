"use client";

import React from "react";
import { motion } from "framer-motion";
import { FlaskConical, Lightbulb, Building2, Handshake, ChevronRight, ExternalLink, Rocket } from "lucide-react";

const iicEvents = [
  { title: "Smart India Hackathon 2024", date: "March 2024", participants: 120, award: "National Level Finalist" },
  { title: "Innovation Day Celebration", date: "October 2023", participants: 200, award: "—" },
  { title: "Start-Up Bootcamp", date: "August 2023", participants: 80, award: "—" },
  { title: "Design Thinking Workshop", date: "July 2023", participants: 60, award: "—" },
];

const mous = [
  { company: "Microsoft Corporation", type: "Technology Partner", year: 2023, benefit: "Azure cloud labs, certifications, internships" },
  { company: "TCS iON", type: "Training Partner", year: 2022, benefit: "Assessment platforms, skill development programs" },
  { company: "Infosys Springboard", type: "Academic Partner", year: 2023, benefit: "Free courses, training resources for students" },
  { company: "NASSCOM", type: "Industry Association", year: 2022, benefit: "FutureSkills platform access, industry connections" },
  { company: "IBM SkillsBuild", type: "Technology Partner", year: 2023, benefit: "AI & Cloud certifications, mentoring" },
  { company: "Google for Education", type: "Technology Partner", year: 2024, benefit: "Google Workspace, training resources" },
];

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1a2b4c] to-[#E53935]/70 py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <FlaskConical size={16} /> Innovation Ecosystem
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Research & Innovation</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Fostering a culture of curiosity, creativity, and cutting-edge research to solve real-world problems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* R&D Cell */}
      <section id="rnd" className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center">
                <FlaskConical className="text-brand-red" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">R&D Cell</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              The Research & Development Cell at NNRG promotes research activities among faculty and students. It facilitates funded research projects, publications in reputed journals, and collaboration with industry and research institutions.
            </p>
            <ul className="space-y-2">
              {["Funded research projects", "Journal & conference publications", "Patent filings", "Research seminars & workshops", "Collaboration with IITs & NITs"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-brand-red/10 to-brand-orange/10 rounded-3xl p-8 grid grid-cols-2 gap-4">
            {[
              { label: "Research Projects", value: "25+" },
              { label: "Publications", value: "150+" },
              { label: "Patents Filed", value: "8" },
              { label: "Research Scholars", value: "12" },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 text-center shadow-sm">
                <div className="text-2xl font-black text-brand-red">{s.value}</div>
                <div className="text-gray-500 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IIC */}
      <section id="iic" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center">
              <Lightbulb className="text-brand-purple" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">IIC — Innovation & Incubation Cell</h2>
              <p className="text-gray-500 text-sm">Supported by Ministry of Education's Innovation Council</p>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">
            The Institution's Innovation Council (IIC) at NNRG promotes innovation and startup culture. IIC organizes hackathons, workshops, and entrepreneurship programs, helping students transform their ideas into viable businesses.
          </p>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 bg-brand-purple/5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Recent IIC Events</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {iicEvents.map((event, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">{event.title}</p>
                    <p className="text-gray-400 text-sm">{event.date} • {event.participants} participants</p>
                  </div>
                  {event.award !== "—" && (
                    <span className="px-3 py-1 bg-brand-purple/10 text-brand-purple text-xs font-bold rounded-full">
                      🏆 {event.award}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <a href="https://www.nnrg.edu.in/iicevents.php" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-purple text-white rounded-xl font-semibold text-sm hover:bg-purple-700 transition-colors">
              View All IIC Events <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* IIIC */}
      <section id="iiic" className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center">
            <Building2 className="text-brand-blue" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">IIIC — Industry Institute Interaction Cell</h2>
            <p className="text-gray-500 text-sm">Bridging academia and industry</p>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">
          The Industry Institute Interaction Cell (IIIC) at NNRG facilitates strong partnerships between the institution and industry. IIIC organizes expert talks, industrial visits, collaborative projects, and placement drives.
        </p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: "Industry Expert Talks", value: "80+", icon: "🎤" },
            { label: "Industrial Visits", value: "30+", icon: "🏭" },
            { label: "Collaborative Projects", value: "15+", icon: "🤝" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-2xl font-black text-brand-blue">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MoUs */}
      <section id="mous" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Handshake className="text-brand-orange" size={28} />
            <h2 className="text-2xl font-bold text-gray-900">Memoranda of Understanding (MoUs)</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {mous.map((mou, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-gray-900">{mou.company}</h3>
                  <span className="px-2.5 py-1 bg-brand-blue/10 text-brand-blue text-xs font-bold rounded-full">{mou.year}</span>
                </div>
                <span className="inline-block px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full mb-3">{mou.type}</span>
                <p className="text-gray-500 text-sm">{mou.benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-[#1a2b4c] to-[#E53935]/80 rounded-3xl p-10 text-center text-white">
          <Rocket size={48} className="mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl font-bold mb-3">Have a Research Idea?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Connect with the R&D Cell or IIC to explore funding opportunities, mentoring, and collaboration with industry experts.
          </p>
          <a href="mailto:research@nnrg.edu.in"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-brand-red rounded-xl font-bold hover:bg-gray-100 transition-colors">
            Contact R&D Cell <ChevronRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
