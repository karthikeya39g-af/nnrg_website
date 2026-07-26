import re
import os

filepath = '/home/karthikeya/Downloads/nnrg-campus-navigator/src/app/curriculum/page.tsx'

with open(filepath, 'r') as f:
    content = f.read()

# 1. Update imports
imports_pattern = r'import { \n  BookOpen, Code, Database, Brain, Cloud, Terminal, Monitor, Cpu, \n  Layers, BarChart, ChevronDown, Rocket, Target, Users, Search, \n  Lightbulb, Briefcase, Calendar, Shield, CheckCircle, Network, ArrowRight\n} from "lucide-react";'
new_imports = '''import { 
  BookOpen, Code, Database, Brain, Cloud, Terminal, Monitor, Cpu, 
  Layers, BarChart, ChevronDown, Rocket, Target, Users, Search, 
  Lightbulb, Briefcase, Calendar, Shield, CheckCircle, Network, ArrowRight,
  Laptop, GraduationCap, Server, FileText
} from "lucide-react";'''
content = content.replace(imports_pattern, new_imports)

framer_motion_pattern = r'import { motion, AnimatePresence } from "framer-motion";'
new_framer_motion = 'import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";'
content = content.replace(framer_motion_pattern, new_framer_motion)

react_import_pattern = r'import React, { useState } from "react";'
new_react_import = 'import React, { useState, useRef } from "react";'
content = content.replace(react_import_pattern, new_react_import)


# 2. Add Roadmap Milestones
milestones_code = '''
const ROADMAP_MILESTONES = [
  {
    year: "Year 1",
    title: "Foundation",
    color: "from-blue-400 to-blue-600",
    shadow: "shadow-blue-500/20",
    border: "border-blue-200",
    bg: "bg-blue-50/50",
    icon: Laptop,
    activities: [
      "Programming Fundamentals",
      "Python Programming",
      "Data Structures",
      "Engineering Mathematics",
      "Communication Skills",
      "Mini Coding Projects",
      "Hackathon Participation"
    ]
  },
  {
    year: "Year 2",
    title: "Development",
    color: "from-purple-400 to-purple-600",
    shadow: "shadow-purple-500/20",
    border: "border-purple-200",
    bg: "bg-purple-50/50",
    icon: Code,
    activities: [
      "Java Programming",
      "DBMS",
      "Software Engineering",
      "Operating Systems",
      "Machine Learning Basics",
      "React / Node.js",
      "Mini Industry Project"
    ]
  },
  {
    year: "Year 3",
    title: "AI",
    color: "from-orange-400 to-orange-600",
    shadow: "shadow-orange-500/20",
    border: "border-orange-200",
    bg: "bg-orange-50/50",
    icon: Brain,
    activities: [
      "Data Science",
      "Big Data Analytics",
      "Artificial Intelligence",
      "Cloud Computing",
      "Research Projects",
      "Hackathons",
      "Summer Internship",
      "Open Source Contributions"
    ]
  },
  {
    year: "Year 4",
    title: "Career",
    color: "from-emerald-400 to-emerald-600",
    shadow: "shadow-emerald-500/20",
    border: "border-emerald-200",
    bg: "bg-emerald-50/50",
    icon: Rocket,
    activities: [
      "Predictive Analytics",
      "NLP",
      "Professional Electives",
      "Capstone Project",
      "Industrial Internship",
      "Placement Preparation",
      "Resume Building",
      "Campus Placements"
    ]
  }
];

const SKILL_BADGES = ["Python", "Java", "Machine Learning", "Big Data", "Cloud", "AI", "Career"];
'''

content = content.replace('export default function CurriculumRoadmap() {', milestones_code + '\nexport default function CurriculumRoadmap() {\n  const containerRef = useRef<HTMLDivElement>(null);\n  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });\n  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });\n')

# 3. Replace the 4-YEAR LEARNING JOURNEY section
start_marker = '{/* 2 & 3. 4-YEAR LEARNING JOURNEY (TREASURE MAP) */}'
end_marker = '{/* 4. DATA SCIENCE CAREER TREE */}'

new_roadmap_section = '''
      {/* 2 & 3. PREMIUM INTERACTIVE ROADMAP */}
      <section ref={containerRef} className="w-full py-32 bg-gray-50 relative overflow-hidden">
        
        {/* Layered Premium Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-300/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-300/10 blur-[120px]" />
          <div className="absolute top-[40%] right-[10%] w-[30%] h-[30%] rounded-full bg-orange-300/10 blur-[100px]" />
          
          {/* Hexagonal / Dot Pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          
          {/* Floating Educational Elements */}
          <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[15%] left-[10%] text-gray-400 opacity-10"><Laptop size={64} /></motion.div>
          <motion.div animate={{ y: [0, 25, 0], rotate: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute top-[35%] right-[15%] text-gray-400 opacity-10"><Cpu size={80} /></motion.div>
          <motion.div animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute top-[60%] left-[15%] text-gray-400 opacity-10"><Cloud size={70} /></motion.div>
          <motion.div animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} className="absolute bottom-[15%] right-[10%] text-gray-400 opacity-10"><GraduationCap size={90} /></motion.div>
        </div>

        <div className="w-full px-6 md:px-12 lg:px-24 mx-auto relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-extrabold font-poppins text-gray-900 mb-6 tracking-tight">Your Four-Year Learning Journey</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover how every semester builds your knowledge, technical skills, practical experience, and career readiness in Artificial Intelligence and Data Science.
            </p>
          </div>

          <div className="max-w-5xl mx-auto relative">
            
            {/* Animated SVG Path (Desktop only) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-2 -translate-x-1/2 z-0">
               <svg className="absolute top-0 left-[-49px] w-[100px] h-full" preserveAspectRatio="none" viewBox="0 0 100 1000">
                  <motion.path
                    d="M 50 0 C 50 100, 10 150, 10 250 C 10 350, 90 400, 90 500 C 90 600, 10 650, 10 750 C 10 850, 50 900, 50 1000"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                    strokeDasharray="10 10"
                    className="opacity-30"
                  />
                  <motion.path
                    d="M 50 0 C 50 100, 10 150, 10 250 C 10 350, 90 400, 90 500 C 90 600, 10 650, 10 750 C 10 850, 50 900, 50 1000"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    style={{ pathLength }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="33%" stopColor="#a855f7" />
                      <stop offset="66%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
               </svg>
            </div>
            
            {/* Mobile Vertical Line */}
            <div className="md:hidden absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 opacity-20 z-0"></div>

            <div className="relative z-10 flex flex-col gap-24 md:gap-32">
              {ROADMAP_MILESTONES.map((year, idx) => {
                const isEven = idx % 2 === 0;
                
                return (
                  <div key={idx} className="relative flex flex-col md:flex-row items-center w-full group">
                    
                    {/* Timeline Node (Mobile: Left, Desktop: Center) */}
                    <div className={`absolute left-8 md:left-1/2 w-12 h-12 -translate-x-1/2 bg-white rounded-full border-4 ${year.border} flex items-center justify-center shadow-lg z-20 group-hover:scale-125 transition-transform duration-300`}>
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${year.color}`} />
                    </div>

                    {/* Desktop Layout Alternation */}
                    <div className={`hidden md:flex w-full ${isEven ? "justify-start" : "justify-end"}`}>
                      <div className={`w-5/12 ${isEven ? "pr-12 text-right" : "pl-12 text-left"}`}>
                        <motion.div 
                          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.6 }}
                          className={`bg-white/80 backdrop-blur-xl border ${year.border} p-8 rounded-3xl shadow-xl ${year.shadow} hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
                        >
                          <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-32 h-32 bg-gradient-to-br ${year.color} opacity-5 rounded-full blur-3xl`} />
                          
                          <div className={`flex items-center gap-4 mb-6 ${isEven ? 'justify-end' : 'justify-start'}`}>
                            {isEven ? (
                              <>
                                <div>
                                  <h3 className="text-3xl font-black text-gray-900">{year.year}</h3>
                                  <p className={`font-bold bg-clip-text text-transparent bg-gradient-to-r ${year.color}`}>{year.title}</p>
                                </div>
                                <div className={`p-4 rounded-2xl ${year.bg} text-gray-900`}>
                                  <year.icon size={32} />
                                </div>
                              </>
                            ) : (
                              <>
                                <div className={`p-4 rounded-2xl ${year.bg} text-gray-900`}>
                                  <year.icon size={32} />
                                </div>
                                <div>
                                  <h3 className="text-3xl font-black text-gray-900">{year.year}</h3>
                                  <p className={`font-bold bg-clip-text text-transparent bg-gradient-to-r ${year.color}`}>{year.title}</p>
                                </div>
                              </>
                            )}
                          </div>
                          
                          <ul className="space-y-3">
                            {year.activities.map((act, i) => (
                              <li key={i} className={`flex items-center gap-3 text-gray-700 font-medium text-lg ${isEven ? 'justify-end' : 'justify-start'}`}>
                                {isEven && <span>{act}</span>}
                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${year.color}`} />
                                {!isEven && <span>{act}</span>}
                              </li>
                            ))}
                          </ul>
                          
                          <button onClick={() => setExpandedSem(`${year.year}-Semester I`)} className={`mt-8 px-6 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:text-white hover:bg-gray-900 transition-colors w-full`}>
                            View Detailed Subjects
                          </button>
                        </motion.div>
                      </div>
                    </div>
                    
                    {/* Mobile Layout */}
                    <div className="md:hidden w-full pl-20 pr-4">
                      <motion.div 
                          initial={{ opacity: 0, x: 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          className={`bg-white/90 backdrop-blur-md border ${year.border} p-6 rounded-3xl shadow-xl ${year.shadow} relative overflow-hidden`}
                        >
                          <div className="flex items-center gap-4 mb-6">
                            <div className={`p-3 rounded-2xl ${year.bg} text-gray-900`}>
                              <year.icon size={24} />
                            </div>
                            <div>
                              <h3 className="text-2xl font-black text-gray-900">{year.year}</h3>
                              <p className={`font-bold text-sm bg-clip-text text-transparent bg-gradient-to-r ${year.color}`}>{year.title}</p>
                            </div>
                          </div>
                          
                          <ul className="space-y-3">
                            {year.activities.map((act, i) => (
                              <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${year.color}`} />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                      </motion.div>
                    </div>

                  </div>
                );
              })}
            </div>
            
            {/* Skill Progression Badges (Desktop only, absolutely positioned between years) */}
            <div className="hidden md:block absolute inset-0 pointer-events-none z-30">
               {SKILL_BADGES.map((badge, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true, margin: "-200px" }}
                   transition={{ delay: 0.2 }}
                   className={`absolute px-4 py-2 bg-white rounded-full font-bold text-sm shadow-md border border-gray-100 flex items-center gap-2`}
                   style={{
                     top: `${(idx + 1) * (100 / (SKILL_BADGES.length + 1))}%`,
                     left: idx % 2 === 0 ? '58%' : '35%',
                   }}
                 >
                   <CheckCircle size={14} className="text-indigo-500" />
                   {badge}
                 </motion.div>
               ))}
            </div>

          </div>
        </div>
      </section>

      {/* 4. DATA SCIENCE CAREER TREE */}
'''
pattern = re.compile(re.escape(start_marker) + r'.*?' + re.escape(end_marker), re.DOTALL)
content = pattern.sub(new_roadmap_section, content)

# 4. Replace Final CTA
cta_start = '{/* 11. FINAL CTA */}'
cta_end = '<style>{`'

new_cta_section = '''
      {/* 11. PREMIUM FINAL CTA */}
      <section className="w-full py-32 relative overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-gray-900 to-gray-900" />
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
        
        <div className="w-full px-6 md:px-12 lg:px-24 text-center mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-300 mb-8 backdrop-blur-xl border border-indigo-500/30">
              <GraduationCap size={40} />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-poppins text-white mb-6 tracking-tight">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
              Explore the complete semester-wise syllabus, laboratories, skill development courses, electives, and project roadmap.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2">
                <FileText size={20} />
                View Complete Curriculum
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 rounded-full font-bold text-lg hover:bg-indigo-600/30 transition-all flex items-center justify-center gap-2">
                Apply Now <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
'''

cta_pattern = re.compile(re.escape(cta_start) + r'.*?' + re.escape(cta_end), re.DOTALL)
content = cta_pattern.sub(new_cta_section, content)

with open(filepath, 'w') as f:
    f.write(content)

print("Page updated successfully!")
