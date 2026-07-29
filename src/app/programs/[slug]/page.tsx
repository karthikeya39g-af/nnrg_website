"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getDeptBySlug, deptSections } from "@/data/programs";
import { ChevronRight, Users, Calendar, Target, Eye, CheckCircle, NotebookPen } from "lucide-react";

export default function DepartmentPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const dept = getDeptBySlug(slug);

  if (!dept) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fafafc]">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Department Not Found</h1>
        <p className="text-gray-500 mb-6">The department you are looking for does not exist.</p>
        <Link href="/programs" className="px-6 py-3 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          Back to Programs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${dept.color} py-24 px-6`}>
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <nav className="flex items-center gap-2 text-white/70 text-sm mb-6">
              <Link href="/programs" className="hover:text-white transition-colors">Programs</Link>
              <ChevronRight size={14} />
              <span className="text-white">{dept.shortName}</span>
            </nav>
            <div className="flex items-start gap-6">
              <div className="text-5xl">{dept.icon}</div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs font-bold uppercase tracking-wider">
                    {dept.school === "engineering" ? "B.Tech" : dept.school === "pharmacy" ? "B.Pharm" : "MBA"}
                  </span>
                  {dept.intake > 0 && (
                    <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs font-bold">
                      {dept.intake} Seats
                    </span>
                  )}
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">{dept.name}</h1>
                <p className="text-white/80 text-lg max-w-2xl">{dept.description}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Established", value: dept.established, icon: Calendar },
            { label: "Intake", value: dept.intake > 0 ? `${dept.intake} seats` : "Service Dept.", icon: Users },
            { label: "School", value: dept.school.charAt(0).toUpperCase() + dept.school.slice(1), icon: NotebookPen },
            { label: "Affiliation", value: "JNTUH", icon: CheckCircle },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <s.icon size={20} className="text-gray-400 mx-auto mb-1" />
              <div className="font-bold text-gray-900 text-lg">{s.value}</div>
              <div className="text-gray-400 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sub-section Navigation */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Department Sections</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {deptSections.map((section, i) => (
            <motion.div key={section.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                href={`/programs/${slug}/${section.slug}`}
                className="group flex items-center justify-between bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-blue/30 hover:bg-blue-50/50 transition-all"
              >
                <span className="font-medium text-gray-700 group-hover:text-brand-blue transition-colors text-sm">
                  {section.label}
                </span>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-brand-blue transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="text-brand-blue" size={24} />
              <h2 className="text-xl font-bold text-gray-900">Vision</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">{dept.vision}</p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Target className="text-brand-purple" size={24} />
              <h2 className="text-xl font-bold text-gray-900">Mission</h2>
            </div>
            <ul className="space-y-3">
              {dept.mission.map((m, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-purple/20 text-brand-purple text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</div>
                  <span className="text-gray-600 text-sm leading-relaxed">{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOD */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-brand-blue to-brand-purple rounded-3xl p-10 text-white flex flex-col md:flex-row items-center gap-8">
          <div className="w-28 h-28 rounded-full bg-white/20 flex items-center justify-center text-5xl flex-shrink-0">
            👨‍🏫
          </div>
          <div>
            <p className="text-white/70 font-medium text-sm uppercase tracking-wider mb-2">Head of Department</p>
            <h2 className="text-2xl font-bold text-white mb-1">{dept.hodName}</h2>
            <p className="text-white/80">{dept.hodQualification}</p>
            <Link
              href={`/programs/${slug}/hod-profile`}
              className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white font-medium text-sm hover:bg-white/20 transition-colors"
            >
              View Full Profile <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
