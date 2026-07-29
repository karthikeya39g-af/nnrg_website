"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, ExternalLink, CheckCircle, Award } from "lucide-react";

const approvals = [
  {
    id: "ugc",
    name: "UGC",
    fullName: "University Grants Commission",
    description:
      "NNRG is recognized by the University Grants Commission (UGC), the statutory body of the Government of India that maintains standards of teaching, examination, and research in universities.",
    color: "brand-blue",
    bg: "bg-brand-blue/10",
    border: "border-brand-blue",
    textColor: "text-brand-blue",
    points: [
      "Recognized under UGC Act 1956",
      "Eligible for UGC grants and scholarships",
      "Degree recognized by all Indian universities",
      "Compliance with UGC regulations and guidelines",
    ],
  },
  {
    id: "aicte",
    name: "AICTE",
    fullName: "All India Council for Technical Education",
    description:
      "NNRG is approved by AICTE, the statutory body and national-level council that regulates technical education in India. All engineering and management programs at NNRG are duly approved.",
    color: "brand-purple",
    bg: "bg-brand-purple/10",
    border: "border-brand-purple",
    textColor: "text-brand-purple",
    points: [
      "AICTE approved institution since 2008",
      "Annual approval for all B.Tech programs",
      "Compliance with AICTE model curriculum",
      "Eligible for AICTE scholarships",
    ],
  },
  {
    id: "pci",
    name: "PCI",
    fullName: "Pharmacy Council of India",
    description:
      "The School of Pharmacy at NNRG is approved by the Pharmacy Council of India, the statutory body for regulating pharmacy education and profession in India.",
    color: "brand-red",
    bg: "bg-brand-red/10",
    border: "border-brand-red",
    textColor: "text-brand-red",
    points: [
      "PCI approved B.Pharm program",
      "Compliance with D. Pharm and B. Pharm regulations",
      "State-of-the-art pharmacy laboratories",
      "Registered pharmacists on faculty",
    ],
  },
  {
    id: "jntuh",
    name: "JNTUH",
    fullName: "Jawaharlal Nehru Technological University Hyderabad",
    description:
      "NNRG is affiliated to JNTUH, one of the leading technical universities in India. All programs follow JNTUH curriculum and regulations, and students appear for JNTUH university examinations.",
    color: "brand-orange",
    bg: "bg-brand-orange/10",
    border: "border-brand-orange",
    textColor: "text-brand-orange",
    points: [
      "Affiliated since 2008",
      "JNTUH approved curriculum and syllabus",
      "University examinations conducted by JNTUH",
      "JNTUH degree certificate issued to graduates",
    ],
  },
];

export default function ApprovalsPage() {
  return (
    <div className="min-h-screen bg-[#fafafc]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] to-[#1E88E5] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Shield size={16} /> Accreditations
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Approvals & Affiliations</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              NNRG is approved by all major regulatory bodies, ensuring our degrees are recognized and respected across India and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-5xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-wrap items-center justify-center gap-6">
          {["NAAC A+", "NBA Accredited", "AICTE Approved", "JNTUH Affiliated", "PCI Approved"].map((badge) => (
            <div key={badge} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-50 border border-gray-200">
              <Award size={16} className="text-brand-blue" />
              <span className="font-bold text-gray-800 text-sm">{badge}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Approval Cards */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-8">
        {approvals.map((a, i) => (
          <motion.div
            key={a.id}
            id={a.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1 }}
            className={`bg-white rounded-3xl shadow-lg border-l-4 ${a.border} p-8 md:p-10`}
          >
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <div className={`inline-flex items-center gap-3 px-5 py-3 rounded-2xl ${a.bg} mb-4`}>
                  <Shield className={a.textColor} size={24} />
                  <span className={`text-2xl font-extrabold ${a.textColor}`}>{a.name}</span>
                </div>
                <p className={`text-sm font-semibold ${a.textColor} mb-2`}>{a.fullName}</p>
              </div>
              <div className="md:w-2/3">
                <p className="text-gray-600 leading-relaxed mb-6">{a.description}</p>
                <ul className="space-y-2">
                  {a.points.map((pt, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle size={16} className={a.textColor} />
                      <span className="text-gray-700 text-sm">{pt}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://www.nnrg.edu.in/approvals-${a.name.toLowerCase()}.php`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl ${a.bg} ${a.textColor} font-semibold text-sm hover:opacity-80 transition-opacity`}
                >
                  View Official Approval <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Documents */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Official Documents</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Mandatory Disclosure", href: "https://nnrg.edu.in/PDF/Mandatory_Disclosure_NNRG_UP.pdf" },
              { label: "Governing Body Committee 2025-26", href: "https://nnrg.edu.in/PDF/GOVERNING-BODY-COMMITTEE-NNRG-2025-26.pdf" },
              { label: "NAAC Certificate", href: "https://www.nnrg.edu.in" },
              { label: "Organizational Chart", href: "https://nnrg.edu.in/images/organization-chart.png" },
            ].map((doc) => (
              <a
                key={doc.label}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-blue/30 transition-all group"
              >
                <span className="font-medium text-gray-800 group-hover:text-brand-blue transition-colors">{doc.label}</span>
                <ExternalLink size={16} className="text-gray-400 group-hover:text-brand-blue transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
