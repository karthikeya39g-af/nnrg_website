"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Crown, GraduationCap, Quote } from "lucide-react";

const leaders = [
  {
    id: "chairman",
    role: "Chairman's Desk",
    name: "Sri Nalla Narasimha Reddy",
    icon: Crown,
    color: "brand-blue",
    bg: "bg-brand-blue/10",
    iconColor: "text-brand-blue",
    border: "border-brand-blue",
    message: `It gives me immense pleasure to welcome you to NNR Group of Institutions. Since our establishment, our relentless pursuit has been to provide an environment where students can grow intellectually, professionally, and personally.

We believe that education is the most powerful weapon to change the world. At NNRG, we have created a world-class infrastructure, engaged eminent faculty, and built strong industry connections to ensure every student gets the best possible start to their professional journey.

Our commitment to academic excellence, innovation, and values-based education has made us one of the leading institutions in Telangana. I invite you to be part of our growing family and to make the most of the opportunities that await you here.`,
  },
  {
    id: "director",
    role: "Director's Desk",
    name: "Dr. N. Sridhar Reddy",
    icon: User,
    color: "brand-purple",
    bg: "bg-brand-purple/10",
    iconColor: "text-brand-purple",
    border: "border-brand-purple",
    message: `Welcome to NNRG — a place where dreams take shape and futures are built. As the Director, I take immense pride in the institution's journey from its humble beginnings to becoming a premier engineering and management college in the region.

Our faculty are not just teachers — they are mentors, researchers, and innovators who inspire students to go beyond their limits. Our curriculum is continuously updated to align with global industry standards, ensuring our students are industry-ready from day one.

We encourage every student to explore, question, collaborate, and create. The world needs problem-solvers and NNRG is dedicated to producing exactly that. Together, let us build a future that is both prosperous and purposeful.`,
  },
  {
    id: "dean",
    role: "Dean's Desk",
    name: "Dr. K. Rama Mohana Rao",
    icon: GraduationCap,
    color: "brand-red",
    bg: "bg-brand-red/10",
    iconColor: "text-brand-red",
    border: "border-brand-red",
    message: `As Dean of Academic Affairs at NNRG, my primary focus is on delivering an academic experience that is rigorous, relevant, and inspiring. We continuously review and improve our programs to incorporate the latest developments in technology and industry.

Our examination systems, faculty development programs, and student support services are all designed with one goal in mind — helping every student achieve their full potential. We maintain high academic standards while also nurturing creativity and critical thinking.

I encourage all students to actively participate in seminars, workshops, research activities, and competitions. These experiences will complement your academic learning and prepare you for the challenges and opportunities that lie ahead in your career.`,
  },
];

export default function AdministrationPage() {
  return (
    <div className="min-h-screen bg-[#fafafc]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] to-[#7C3AED] py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Crown size={16} /> Leadership
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Administration</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Meet the visionary leaders who guide NNRG towards excellence, innovation, and impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leader Cards */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
        {leaders.map((leader, i) => (
          <motion.div
            key={leader.id}
            id={leader.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className={`bg-white rounded-3xl shadow-xl border-l-4 ${leader.border} overflow-hidden`}
          >
            <div className="p-8 md:p-12">
              {/* Header */}
              <div className="flex items-start gap-6 mb-8">
                <div className={`w-20 h-20 rounded-2xl ${leader.bg} flex items-center justify-center flex-shrink-0`}>
                  <leader.icon className={leader.iconColor} size={36} />
                </div>
                <div>
                  <p className={`text-sm font-bold ${leader.iconColor} uppercase tracking-widest mb-1`}>{leader.role}</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{leader.name}</h2>
                </div>
              </div>

              {/* Quote */}
              <div className="relative">
                <Quote className={`${leader.iconColor} opacity-20 absolute -top-4 -left-2`} size={48} />
                <div className="pl-6 space-y-4">
                  {leader.message.split("\n\n").map((para, j) => (
                    <p key={j} className="text-gray-600 text-lg leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
