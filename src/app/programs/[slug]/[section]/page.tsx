"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getDeptBySlug, deptSections } from "@/data/programs";
import { getFacultyByDepartment } from "@/data/faculty";
import {
  ChevronRight, Construction, Eye, Target, CheckCircle,
  User, Mail, Phone, GraduationCap, Clock, BookOpen,
} from "lucide-react";

const sectionMeta: Record<string, { title: string; description: string; icon: string }> = {
  "about": { title: "About Department", description: "History, infrastructure, and academic environment of the department.", icon: "🏛️" },
  "vision-mission": { title: "Vision & Mission", description: "The guiding philosophy and strategic goals of the department.", icon: "🎯" },
  "pos-psos": { title: "Program Outcomes & PSOs", description: "Program Outcomes (POs) and Program Specific Outcomes (PSOs) that define graduate competencies.", icon: "📋" },
  "board-of-studies": { title: "Board of Studies", description: "Academic advisory body responsible for curriculum design and review.", icon: "📚" },
  "course-structure": { title: "Course Structure", description: "Semester-wise course structure and credit distribution.", icon: "🗂️" },
  "course-outcomes": { title: "Course Outcomes", description: "Expected learning outcomes for each course in the program.", icon: "✅" },
  "hod-profile": { title: "HOD Profile", description: "Detailed profile of the Head of Department.", icon: "👨‍🏫" },
  "faculty": { title: "Department Faculty", description: "Our dedicated faculty members with their qualifications and specializations.", icon: "👩‍💼" },
  "labs": { title: "Department Labs", description: "State-of-the-art laboratories equipped with the latest instruments and software.", icon: "🔬" },
  "activities": { title: "Department Activities", description: "Workshops, seminars, technical events, and activities organized by the department.", icon: "🎪" },
  "faculty-achievements": { title: "Faculty Achievements", description: "Awards, publications, research projects, and recognitions by faculty.", icon: "🏆" },
  "student-achievements": { title: "Student Achievements", description: "Academic, technical, and co-curricular achievements of our students.", icon: "⭐" },
  "feedback": { title: "Feedback", description: "Student, parent, alumni, and employer feedback forms for continuous improvement.", icon: "📝" },
};

export default function DeptSectionPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const section = params?.section as string;

  const dept = getDeptBySlug(slug);
  const meta = sectionMeta[section];

  if (!dept || !meta) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fafafc]">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
        <Link href="/programs" className="mt-4 px-6 py-3 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          Back to Programs
        </Link>
      </div>
    );
  }

  const facultyList = getFacultyByDepartment(slug);

  return (
    <div className="min-h-screen bg-[#fafafc]">
      {/* Header */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${dept.color} py-20 px-6`}>
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative max-w-5xl mx-auto">
          <nav className="flex items-center gap-2 text-white/70 text-sm mb-6 flex-wrap">
            <Link href="/programs" className="hover:text-white transition-colors">Programs</Link>
            <ChevronRight size={14} />
            <Link href={`/programs/${slug}`} className="hover:text-white transition-colors">{dept.shortName}</Link>
            <ChevronRight size={14} />
            <span className="text-white">{meta.title}</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="text-5xl">{meta.icon}</div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white">{meta.title}</h1>
              <p className="text-white/80 mt-1">{dept.name}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">

          {/* ─── FACULTY SECTION: Show real data ─── */}
          {section === "faculty" && (
            <div className="space-y-4">
              <p className="text-gray-500 text-sm mb-6">{dept.shortName} has {facultyList.length} faculty members dedicated to quality education and research.</p>
              {facultyList.map((f, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex gap-5"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                    👤
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg">{f.name}</h3>
                    <p className="text-brand-blue font-medium text-sm">{f.designation}</p>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5"><GraduationCap size={13} /> {f.qualification}</span>
                      <span className="flex items-center gap-1.5"><BookOpen size={13} /> {f.specialization}</span>
                      <span className="flex items-center gap-1.5"><Clock size={13} /> {f.experience}</span>
                      {f.email && <a href={`mailto:${f.email}`} className="flex items-center gap-1.5 hover:text-brand-blue transition-colors"><Mail size={13} /> {f.email}</a>}
                    </div>
                  </div>
                </motion.div>
              ))}
              {facultyList.length === 0 && (
                <ComingSoonCard dept={dept} meta={meta} section={section} />
              )}
            </div>
          )}

          {/* ─── HOD PROFILE: Show real data ─── */}
          {section === "hod-profile" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex gap-6 mb-8">
                <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-4xl flex-shrink-0`}>
                  👨‍🏫
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Head of Department</p>
                  <h2 className="text-2xl font-bold text-gray-900">{dept.hodName}</h2>
                  <p className="text-brand-blue font-medium mt-1">{dept.hodQualification}</p>
                  <p className="text-gray-500 mt-1 text-sm">{dept.name}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="font-bold text-gray-900">Professional Profile</h3>
                <p className="text-gray-600 leading-relaxed">
                  {dept.hodName} leads the {dept.name} department at NNRG with a strong commitment to academic excellence, 
                  research, and student development. With expertise in {dept.hodQualification}, 
                  the HOD has been instrumental in shaping the department's vision and guiding students toward successful careers.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Under their leadership, the department has achieved significant milestones in placements, research publications, 
                  and industry collaborations. The HOD actively encourages students to participate in hackathons, research projects, 
                  and extracurricular activities.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "Qualification", value: dept.hodQualification },
                  { label: "Department", value: dept.shortName },
                  { label: "Area of Expertise", value: dept.mission[0].split(".")[0] },
                  { label: "Email", value: `hod.${slug.replace("-", "")}@nnrg.edu.in` },
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="font-medium text-gray-800">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ─── VISION MISSION: Show real data ─── */}
          {section === "vision-mission" && (
            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl shadow-md p-8">
                <div className="flex items-center gap-3 mb-5">
                  <Eye className="text-brand-blue" size={24} />
                  <h2 className="text-xl font-bold text-gray-900">Vision</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">{dept.vision}</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-md p-8">
                <div className="flex items-center gap-3 mb-5">
                  <Target className="text-brand-purple" size={24} />
                  <h2 className="text-xl font-bold text-gray-900">Mission</h2>
                </div>
                <ul className="space-y-4">
                  {dept.mission.map((m, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-7 h-7 rounded-full bg-brand-purple/15 text-brand-purple text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        M{i + 1}
                      </div>
                      <p className="text-gray-600 leading-relaxed">{m}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          )}

          {/* ─── ABOUT: Show dept description ─── */}
          {section === "about" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-md p-8 space-y-6">
              <p className="text-gray-600 leading-relaxed text-lg">{dept.description}</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: "Established", value: dept.established },
                  { label: "Total Intake", value: dept.intake > 0 ? `${dept.intake} seats` : "Support Dept." },
                  { label: "Accreditation", value: "NBA / NAAC A+" },
                ].map((s, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="font-bold text-gray-900 text-xl">{s.value}</div>
                    <div className="text-gray-400 text-xs mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Mission Highlights</h3>
                <ul className="space-y-2">
                  {dept.mission.map((m, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle size={15} className="text-brand-blue mt-0.5 flex-shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* ─── ALL OTHER SECTIONS: Coming soon ─── */}
          {!["faculty", "hod-profile", "vision-mission", "about"].includes(section) && (
            <ComingSoonCard dept={dept} meta={meta} section={section} />
          )}
        </div>

        {/* ─── SIDEBAR ─── */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5">
            <h3 className="font-bold text-gray-900 mb-4 text-xs uppercase tracking-wider text-gray-400">All Sections</h3>
            <div className="space-y-0.5">
              {deptSections.map((s) => (
                <Link key={s.slug} href={`/programs/${slug}/${s.slug}`}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    s.slug === section
                      ? "bg-brand-blue/10 text-brand-blue font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-brand-blue"
                  }`}
                >
                  {s.label}
                  <ChevronRight size={14} className="opacity-40" />
                </Link>
              ))}
            </div>
          </div>

          <Link href={`/programs/${slug}`}
            className={`flex items-center gap-3 bg-gradient-to-br ${dept.color} p-5 rounded-2xl text-white font-semibold hover:opacity-90 transition-opacity`}
          >
            <span className="text-2xl">{dept.icon}</span>
            <div>
              <p className="text-xs text-white/70 mb-0.5">Back to</p>
              <p>{dept.shortName} Overview</p>
            </div>
          </Link>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">HOD Contact</p>
            <p className="font-bold text-gray-900 text-sm">{dept.hodName}</p>
            <p className="text-gray-500 text-xs mt-1">{dept.hodQualification}</p>
            <a href={`mailto:hod.${slug.replace("-", "")}@nnrg.edu.in`}
              className="flex items-center gap-1.5 text-brand-blue text-xs mt-3 hover:underline">
              <Mail size={12} /> hod.{slug.replace("-", "")}@nnrg.edu.in
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComingSoonCard({ dept, meta, section }: { dept: any; meta: any; section: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-md border border-gray-100 p-10 text-center">
      <div className="w-20 h-20 rounded-full bg-brand-blue/10 flex items-center justify-center mx-auto mb-6">
        <Construction className="text-brand-blue" size={36} />
      </div>
      <h2 className="text-xl font-bold text-gray-900 mb-3">{meta.title}</h2>
      <p className="text-gray-500 leading-relaxed max-w-md mx-auto mb-6">{meta.description}</p>
      <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 font-medium text-sm mb-6">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        Content being updated — check official website
      </div>
      <div>
        <a href={`https://www.nnrg.edu.in/${dept.slug.replace(/-/g, "")}${section !== "about" ? section.replace(/-/g, "") : ""}.php`}
          target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-blue text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors">
          View on NNRG Official <ChevronRight size={16} />
        </a>
      </div>
    </motion.div>
  );
}
