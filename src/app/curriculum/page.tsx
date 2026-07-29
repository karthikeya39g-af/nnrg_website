"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  BookOpen, Code, Database, Brain, Cloud, Terminal, Monitor, Cpu, 
  Layers, BarChart, ChevronDown, Rocket, Target, Users, Search, 
  Lightbulb, Briefcase, Calendar, Shield, CheckCircle, Network, ArrowRight, Laptop, GraduationCap, Server, FileText
} from "lucide-react";

const R25_SEMESTERS = [
  {
    year: "Year 1",
    semesters: [
      {
        title: "Semester I",
        subjects: [
          "Matrices and Calculus",
          "Engineering Chemistry",
          "Electronic Devices",
          "Basic Electrical Engineering",
          "Programming for Problem Solving",
          "Engineering Chemistry Lab",
          "Programming Lab",
          "Engineering Workshop",
          "Electrical Lab"
        ],
        skills: ["Logical Thinking", "Problem Solving", "C Programming", "Mathematics", "Engineering Fundamentals"],
        projects: "Mini coding assignments, Programming challenges"
      },
      {
        title: "Semester II",
        subjects: [
          "Data Structures",
          "Python Programming",
          "Physics",
          "Engineering Graphics",
          "English Communication",
          "IT Workshop"
        ],
        skills: ["Python", "Data Structures", "Algorithms", "Object Oriented Thinking"],
        projects: "Data Structure visualizers, CLI applications"
      }
    ]
  },
  {
    year: "Year 2",
    semesters: [
      {
        title: "Semester III",
        subjects: [
          "Computer Organization",
          "Object Oriented Programming (Java)",
          "Database Management Systems",
          "Discrete Mathematics",
          "Design and Analysis of Algorithms"
        ],
        skills: ["Java", "SQL", "Database Design", "Algorithm Optimization"],
        projects: "Database inventory system, Sorting visualizers"
      },
      {
        title: "Semester IV",
        subjects: [
          "Operating Systems",
          "Web Technologies",
          "Software Engineering",
          "Probability and Statistics",
          "Introduction to AI"
        ],
        skills: ["HTML/CSS/JS", "React", "Node.js", "Statistical Modeling", "AI Basics"],
        projects: "Full-stack web application, Basic AI models"
      }
    ]
  },
  {
    year: "Year 3",
    semesters: [
      {
        title: "Semester V",
        subjects: [
          "Machine Learning",
          "Computer Networks",
          "Compiler Design",
          "Data Warehousing & Data Mining",
          "Professional Elective - I"
        ],
        skills: ["Machine Learning", "Scikit-learn", "Networking Protocols", "Data Mining"],
        projects: "Predictive ML models, Network packet analyzer"
      },
      {
        title: "Semester VI",
        subjects: [
          "Deep Learning",
          "Big Data Analytics",
          "Cloud Computing",
          "Professional Elective - II",
          "Open Elective - I"
        ],
        skills: ["Deep Learning", "TensorFlow", "Hadoop/Spark", "AWS/Azure"],
        projects: "Neural network classifiers, Big data processing pipeline"
      }
    ]
  },
  {
    year: "Year 4",
    semesters: [
      {
        title: "Semester VII",
        subjects: [
          "Natural Language Processing",
          "Information Security",
          "Professional Elective - III",
          "Professional Elective - IV",
          "Open Elective - II"
        ],
        skills: ["NLP", "NLTK/Spacy", "Cryptography", "Cybersecurity"],
        projects: "Chatbot, Sentiment analysis tool"
      },
      {
        title: "Semester VIII",
        subjects: [
          "Professional Elective - V",
          "Professional Elective - VI",
          "Open Elective - III",
          "Major Project",
          "Seminar"
        ],
        skills: ["Project Management", "Research", "Technical Writing", "Presentation"],
        projects: "Industry-sponsored capstone project"
      }
    ]
  }
];


const ROADMAP_MILESTONES = [
  {
    year: "Year 1",
    title: "Foundation",
    color: "from-blue-400 to-blue-600",
    shadow: "shadow-blue-500/20",
    border: "border-blue-200",
    bg: "bg-blue-50/50",
    icon: Laptop,
    description: "Build a strong foundation in programming, mathematics, and problem-solving while developing analytical thinking and communication skills.",
    highlights: ["Programming Fundamentals", "Python Programming", "Data Structures", "Engineering Mathematics", "Communication Skills"],
    skills: ["Problem Solving", "Logical Thinking", "Python Development", "Algorithm Design", "Team Collaboration"],
    projects: ["Calculator App", "Student Record System", "CLI Applications", "Python Mini Projects"],
    careerFoundation: "This year prepares students with the core knowledge required for advanced subjects such as Java, Machine Learning, and Data Science."
  },
  {
    year: "Year 2",
    title: "Development",
    color: "from-purple-400 to-purple-600",
    shadow: "shadow-purple-500/20",
    border: "border-purple-200",
    bg: "bg-purple-50/50",
    icon: Code,
    description: "Transition into core software engineering concepts, database design, and object-oriented programming to build functional applications.",
    highlights: ["Java Programming", "Database Management", "Software Engineering", "Operating Systems", "Machine Learning Basics"],
    skills: ["Java", "SQL Database Design", "Software Architecture", "Web Development", "AI Fundamentals"],
    projects: ["Inventory Management System", "Full-stack Web App", "Sorting Visualizers", "Basic AI Models"],
    careerFoundation: "Provides the necessary architectural knowledge and database skills needed for advanced Big Data and scalable cloud systems."
  },
  {
    year: "Year 3",
    title: "AI & Analytics",
    color: "from-orange-400 to-orange-600",
    shadow: "shadow-orange-500/20",
    border: "border-orange-200",
    bg: "bg-orange-50/50",
    icon: Brain,
    description: "Dive deep into the world of Artificial Intelligence, exploring machine learning models, neural networks, and big data processing.",
    highlights: ["Machine Learning", "Deep Learning", "Big Data Analytics", "Cloud Computing", "Natural Language Processing"],
    skills: ["TensorFlow & Keras", "Data Mining", "Hadoop & Spark", "AWS / Azure Cloud", "NLP"],
    projects: ["Predictive ML Models", "Neural Network Classifiers", "Sentiment Analysis Tool", "Big Data Pipeline"],
    careerFoundation: "Directly translates to industry-ready skills for roles such as Data Scientist, ML Engineer, and AI Architect."
  },
  {
    year: "Year 4",
    title: "Career & Specialization",
    color: "from-emerald-400 to-emerald-600",
    shadow: "shadow-emerald-500/20",
    border: "border-emerald-200",
    bg: "bg-emerald-50/50",
    icon: Rocket,
    description: "Finalize your expertise with specialized electives, real-world industry internships, and a comprehensive major capstone project.",
    highlights: ["Predictive Analytics", "Professional Electives", "Capstone Project", "Industrial Internship", "Placement Preparation"],
    skills: ["Project Management", "Technical Research", "Product Development", "Interview Readiness", "System Design"],
    projects: ["Industry-sponsored Capstone", "Research Papers", "Production AI System", "Open Source Contributions"],
    careerFoundation: "Bridges the gap between academic learning and corporate environments, ensuring you are fully prepared for successful campus placements."
  }
];


const CAREERS = [
  { id: 'ds', title: 'Data Scientist', branch: 'Machine Learning', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'mle', title: 'ML Engineer', branch: 'Deep Learning', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'aia', title: 'AI Architect', branch: 'Artificial Intelligence', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'da', title: 'Data Analyst', branch: 'Data Visualization', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'de', title: 'Data Engineer', branch: 'Big Data Analytics', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'cae', title: 'Cloud AI Engineer', branch: 'Cloud Computing', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
];

const SKILL_BADGES = ["Python", "Java", "Machine Learning", "Big Data", "Cloud", "AI", "Career"];

export default function CurriculumRoadmap() {
  const [expandedYear, setExpandedYear] = useState<number | null>(null);
  const [hoveredCareer, setHoveredCareer] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });

  const [regulation, setRegulation] = useState<"R25" | "R22">("R25");
  const [expandedSem, setExpandedSem] = useState<string | null>("Year 1-Semester I");

  return (
    <div className="min-h-screen bg-white font-inter overflow-x-hidden text-gray-900">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full pt-32 pb-24 lg:pt-40 lg:pb-32 flex flex-col items-center justify-center overflow-hidden bg-indigo-900">
        {/* Animated Mesh Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 -z-10" />
        <div className="absolute inset-0 opacity-20 -z-10" 
             style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-10 text-indigo-300 animate-float">
          <Network size={64} strokeWidth={1} />
        </div>
        <div className="absolute bottom-20 right-20 text-purple-300 animate-float" style={{ animationDelay: '2s' }}>
          <Brain size={80} strokeWidth={1} />
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 text-center mx-auto">
          <motion.div 
            initial={{ opacity: 1, y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-800 border border-indigo-700 text-indigo-100 font-medium text-sm mb-6 shadow-md">
              <Rocket size={16} /> Empowering Future AI Leaders
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold font-poppins tracking-tight text-white mb-4 md:mb-6">
              Curriculum Roadmap
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-indigo-50 max-w-3xl mx-auto mb-8 md:mb-10 leading-relaxed font-light">
              Your journey from programming fundamentals to becoming an <span className="font-bold text-white">AI and Data Science professional</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 sm:gap-4 bg-white/10 backdrop-blur-md p-2 rounded-2xl sm:rounded-full border border-white/20 w-full sm:w-max mx-auto shadow-xl">
              <button 
                onClick={() => setRegulation("R25")}
                className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-xl sm:rounded-full font-semibold transition-all ${regulation === "R25" ? "bg-white text-indigo-900 shadow-md" : "text-indigo-100 hover:text-white hover:bg-white/10"}`}
              >
                R25 Regulations
              </button>
              <button 
                onClick={() => setRegulation("R22")}
                className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-xl sm:rounded-full font-semibold transition-all ${regulation === "R22" ? "bg-white text-indigo-900 shadow-md" : "text-indigo-100 hover:text-white hover:bg-white/10"}`}
              >
                R22 Regulations
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      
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
                const isExpanded = expandedYear === idx;
                
                return (
                  <div key={idx} className="relative flex flex-col md:flex-row items-center w-full group">
                    
                    {/* Timeline Node */}
                    <div className={`absolute left-8 md:left-1/2 w-12 h-12 -translate-x-1/2 bg-white rounded-full border-4 ${isExpanded ? year.border : 'border-gray-200'} flex items-center justify-center shadow-lg z-20 group-hover:scale-125 transition-all duration-300 ${isExpanded ? 'scale-125 shadow-' + year.color.split('-')[1] + '-500/50' : ''}`}>
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${year.color}`} />
                    </div>

                    {/* Desktop Layout */}
                    <div className={`hidden md:flex w-full ${isEven ? "justify-start" : "justify-end"}`}>
                      <div className={`w-5/12 ${isEven ? "pr-12" : "pl-12"}`}>
                        <motion.div 
                          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.6 }}
                          className={`bg-white/90 backdrop-blur-xl border p-8 rounded-3xl transition-all duration-300 relative overflow-hidden ${isExpanded ? year.border + ' shadow-2xl ' + year.shadow + ' -translate-y-2' : 'border-gray-200 shadow-md hover:-translate-y-1 hover:shadow-lg'}`}
                        >
                          <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-48 h-48 bg-gradient-to-br ${year.color} rounded-full blur-3xl transition-opacity duration-300 ${isExpanded ? 'opacity-10' : 'opacity-5'}`} />
                          
                          <div className={`flex items-center gap-4 mb-4`}>
                            <div className={`p-4 rounded-2xl ${year.bg} text-gray-900`}>
                              <year.icon size={32} />
                            </div>
                            <div>
                              <h3 className="text-3xl font-black text-gray-900">{year.year}</h3>
                              <p className={`font-bold bg-clip-text text-transparent bg-gradient-to-r ${year.color}`}>{year.title}</p>
                            </div>
                          </div>

                          <p className="text-gray-600 mb-6 font-medium leading-relaxed">{year.description}</p>
                          
                          {/* Collapsed/Expanded Content */}
                          <div className="mb-8">
                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">{isExpanded ? 'Semester Highlights' : 'Highlights'}</h4>
                            <ul className="space-y-2">
                              {year.highlights.map((hlt, i) => (
                                <li key={i} className={`flex items-center gap-3 text-gray-800 font-medium`}>
                                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${year.color}`} />
                                  <span>{hlt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="overflow-hidden border-t border-gray-100 pt-6 mt-6"
                              >
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Skills You'll Gain</h4>
                                    <div className="flex flex-wrap gap-2">
                                      {year.skills.map((skill, i) => (
                                        <span key={i} className={`px-3 py-1.5 rounded-full text-sm font-bold border ${year.border} ${year.bg} text-gray-800`}>
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Mini Projects</h4>
                                    <ul className="space-y-2">
                                      {year.projects.map((proj, i) => (
                                        <li key={i} className={`flex items-center gap-2 text-gray-700 font-medium`}>
                                          <CheckCircle size={14} className="text-gray-400" />
                                          <span>{proj}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Career Foundation</h4>
                                    <p className="text-gray-600 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                      {year.careerFoundation}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                          
                          <button 
                            onClick={() => setExpandedYear(isExpanded ? null : idx)} 
                            className={`mt-4 px-6 py-3 rounded-full border border-gray-200 text-sm font-bold text-gray-700 hover:text-white hover:bg-gray-900 transition-colors w-full flex justify-center items-center gap-2`}
                          >
                            {isExpanded ? 'Show Less ↑' : 'View Complete Curriculum ↓'}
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
                          className={`bg-white/95 backdrop-blur-md border p-6 rounded-3xl transition-all duration-300 relative overflow-hidden ${isExpanded ? year.border + ' shadow-xl ' + year.shadow : 'border-gray-200 shadow-md'}`}
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <div className={`p-3 rounded-2xl ${year.bg} text-gray-900`}>
                              <year.icon size={24} />
                            </div>
                            <div>
                              <h3 className="text-2xl font-black text-gray-900">{year.year}</h3>
                              <p className={`font-bold text-sm bg-clip-text text-transparent bg-gradient-to-r ${year.color}`}>{year.title}</p>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-6 font-medium">{year.description}</p>

                          <div className="mb-6">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{isExpanded ? 'Semester Highlights' : 'Highlights'}</h4>
                            <ul className="space-y-2">
                              {year.highlights.map((hlt, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium text-sm">
                                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${year.color}`} />
                                  <span>{hlt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="overflow-hidden border-t border-gray-100 pt-6 mt-6"
                              >
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Skills You'll Gain</h4>
                                    <div className="flex flex-wrap gap-2">
                                      {year.skills.map((skill, i) => (
                                        <span key={i} className={`px-2 py-1 rounded-full text-xs font-bold border ${year.border} ${year.bg} text-gray-800`}>
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Mini Projects</h4>
                                    <ul className="space-y-2">
                                      {year.projects.map((proj, i) => (
                                        <li key={i} className={`flex items-center gap-2 text-gray-700 font-medium text-sm`}>
                                          <CheckCircle size={12} className="text-gray-400" />
                                          <span>{proj}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Career Foundation</h4>
                                    <p className="text-gray-600 text-sm font-medium bg-gray-50 p-3 rounded-lg border border-gray-100">
                                      {year.careerFoundation}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <button 
                            onClick={() => setExpandedYear(isExpanded ? null : idx)} 
                            className={`mt-4 px-4 py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 hover:text-white hover:bg-gray-900 transition-colors w-full flex justify-center items-center gap-2`}
                          >
                            {isExpanded ? 'Show Less ↑' : 'View Complete Curriculum ↓'}
                          </button>
                      </motion.div>
                    </div>

                  </div>
                );
              })}
            </div>
            
            {/* Skill Progression Badges (Desktop only, absolutely positioned between years) */}
            <div className="hidden md:block absolute inset-0 pointer-events-none z-0">
               {SKILL_BADGES.map((badge, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true, margin: "-200px" }}
                   transition={{ delay: 0.2 }}
                   className={`absolute px-4 py-2 bg-white rounded-full font-bold text-sm shadow-md border border-gray-100 flex items-center gap-2 -translate-x-1/2`}
                   style={{
                     top: `${(idx + 1) * (100 / (SKILL_BADGES.length + 1))}%`,
                     left: idx % 2 === 0 ? '54%' : '46%',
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

      
      {/* 4. DIGITAL CAREER TREE */}
      <section className="w-full py-32 bg-gray-900 relative overflow-hidden">
        
        {/* Environment Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-900 to-gray-900" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          {/* Animated waves/lines */}
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-[20%] left-[10%] w-64 h-64 border border-blue-500/20 rounded-full blur-sm" />
          <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute bottom-[20%] right-[10%] w-96 h-96 border border-purple-500/10 rounded-full blur-md" />
        </div>

        <div className="w-full px-6 md:px-12 lg:px-24 text-center mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-extrabold font-poppins text-white mb-4">Tree of Knowledge</h2>
            <p className="text-lg md:text-xl text-blue-200 max-w-2xl mx-auto mb-20">Hover over any career to illuminate the complete learning path from the roots to your future.</p>
          </motion.div>
          
          <div className="relative flex flex-col items-center w-full max-w-6xl mx-auto overflow-visible pb-8">
            
            {/* SVG Background Lines linking the tree (Desktop) */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
               <svg className="w-full h-full" viewBox="0 0 1000 800" preserveAspectRatio="none">
                 {/* Trunk Line */}
                 <motion.path 
                   d="M 500 800 L 500 350" 
                   stroke={hoveredCareer ? "url(#glowGradient)" : "rgba(255,255,255,0.1)"} 
                   strokeWidth={hoveredCareer ? 8 : 4} 
                   markerEnd={hoveredCareer ? "url(#arrowActive)" : "url(#arrowInactive)"}
                   className="transition-all duration-300"
                 />
                 
                 {/* Branch Lines */}
                 {[
                   { id: 'ds', path: "M 500 350 C 400 300, 200 250, 150 150" },
                   { id: 'mle', path: "M 500 350 C 450 300, 300 250, 300 150" },
                   { id: 'aia', path: "M 500 350 C 480 300, 450 250, 450 150" },
                   { id: 'cae', path: "M 500 350 C 520 300, 550 250, 550 150" },
                   { id: 'da', path: "M 500 350 C 550 300, 700 250, 700 150" },
                   { id: 'de', path: "M 500 350 C 600 300, 800 250, 850 150" }
                 ].map((branch, i) => (
                   <motion.path 
                     key={i}
                     d={branch.path} 
                     fill="none"
                     stroke={hoveredCareer === branch.id ? "url(#glowGradient)" : "rgba(255,255,255,0.1)"} 
                     strokeWidth={hoveredCareer === branch.id ? 6 : 2} 
                     markerEnd={hoveredCareer === branch.id ? "url(#arrowActive)" : "url(#arrowInactive)"}
                     className="transition-all duration-300"
                   />
                 ))}

                 <defs>
                   <linearGradient id="glowGradient" x1="0" y1="1" x2="0" y2="0">
                     <stop offset="0%" stopColor="#3b82f6" />
                     <stop offset="50%" stopColor="#a855f7" />
                     <stop offset="100%" stopColor="#06b6d4" />
                   </linearGradient>
                   
                   <marker id="arrowActive" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse">
                     <path d="M 0 0 L 6 3 L 0 6 z" fill="#06b6d4" />
                   </marker>
                   <marker id="arrowInactive" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse">
                     <path d="M 0 0 L 6 3 L 0 6 z" fill="rgba(255,255,255,0.2)" />
                   </marker>
                 </defs>
               </svg>
            </div>

            <div className="flex flex-col-reverse items-center w-full relative z-10 gap-16 lg:gap-8">
              
              {/* 1. ROOTS (Programming Foundation) */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`bg-gray-900/80 backdrop-blur-md border border-gray-800 rounded-3xl p-8 w-full max-w-3xl shadow-2xl transition-all duration-300 ${hoveredCareer ? 'shadow-blue-500/20 border-blue-500/50' : ''}`}
              >
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className={`w-3 h-3 rounded-full bg-blue-500 ${hoveredCareer ? 'animate-ping' : ''}`} />
                  <h3 className="text-2xl font-bold text-white tracking-widest uppercase">Programming Foundation</h3>
                  <div className={`w-3 h-3 rounded-full bg-blue-500 ${hoveredCareer ? 'animate-ping' : ''}`} />
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                  {['Python Programming', 'Problem Solving', 'Mathematics', 'Logical Thinking', 'Programming Fundamentals'].map((root, i) => (
                    <span key={i} className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors duration-300 ${hoveredCareer ? 'bg-blue-500/20 text-blue-200 border border-blue-500/30' : 'bg-gray-800 text-gray-400 border border-gray-700'}`}>
                      {root}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* 2. TRUNK (Core CS) */}
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                whileInView={{ opacity: 1, height: 'auto' }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-4 py-8 relative"
              >
                <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-32 bg-gradient-to-t from-blue-500/5 to-purple-500/5 rounded-full blur-xl transition-opacity duration-300 ${hoveredCareer ? 'opacity-100' : 'opacity-0'}`} />
                
                <h3 className="text-xl font-bold text-purple-300 mb-2 uppercase tracking-widest">Core Computer Science</h3>
                
                {['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'].map((subject, i) => (
                  <div key={i} className={`px-8 py-3 rounded-xl border text-base font-bold transition-all duration-300 backdrop-blur-sm ${hoveredCareer ? 'bg-purple-500/20 text-purple-100 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)] scale-105' : 'bg-gray-800/80 text-gray-400 border-gray-700'}`}>
                    {subject}
                  </div>
                ))}
              </motion.div>

              {/* 3 & 4. BRANCHES & LEAVES (Careers) */}
              <motion.div 
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full mt-12"
              >
                <div className="flex flex-wrap justify-center gap-6 lg:gap-4 relative z-20">
                  {CAREERS.map((career) => {
                    const isHovered = hoveredCareer === career.id;
                    const isOtherHovered = hoveredCareer !== null && hoveredCareer !== career.id;
                    
                    return (
                      <div 
                        key={career.id}
                        onMouseEnter={() => setHoveredCareer(career.id)}
                        onMouseLeave={() => setHoveredCareer(null)}
                        className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${isHovered ? 'scale-110 z-30' : isOtherHovered ? 'opacity-30 scale-95' : 'hover:scale-105'}`}
                      >
                        {/* The Career Leaf */}
                        <div className={`bg-gray-900/90 backdrop-blur-xl border-2 rounded-2xl p-6 w-40 h-40 flex flex-col items-center justify-center text-center shadow-xl transition-all duration-300 ${isHovered ? 'border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.4)]' : 'border-gray-700'}`}>
                          <div className={`w-12 h-12 rounded-full mb-3 flex items-center justify-center transition-colors duration-300 ${isHovered ? 'bg-cyan-500/20 text-cyan-300' : 'bg-gray-800 text-gray-500'}`}>
                            <Briefcase size={24} />
                          </div>
                          <h4 className={`font-bold text-sm ${isHovered ? 'text-white' : 'text-gray-300'}`}>{career.title}</h4>
                        </div>
                        
                        {/* The Branch Label */}
                        <div className={`mt-4 px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${isHovered ? 'bg-cyan-500 text-gray-900 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-gray-800 text-gray-500'}`}>
                          {career.branch}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* 5. SKILLS YOU'LL MASTER */}

      <section className="w-full py-24 bg-[#0a0f1d] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="w-full px-6 md:px-12 lg:px-24 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-4">Technologies You'll Master</h2>
            <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">Industry-standard tools integrated directly into your coursework.</p>
          </div>

          <div className="relative flex overflow-hidden w-full py-4 group" style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
            <motion.div
              animate={{ x: [0, "-50%"] }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="flex whitespace-nowrap gap-4 w-max"
            >
              {[...["Python", "Java", "C", "React", "Node.js", "SQL", "MongoDB", "Git", "Linux", "Power BI", "TensorFlow", "Scikit-Learn", "Hadoop", "Spark", "AWS", "Docker"], ...["Python", "Java", "C", "React", "Node.js", "SQL", "MongoDB", "Git", "Linux", "Power BI", "TensorFlow", "Scikit-Learn", "Hadoop", "Spark", "AWS", "Docker"]].map((skill, idx) => (
                <div key={idx} className="relative px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 transition-all cursor-default overflow-hidden shrink-0">
                  <span className="relative z-10 text-gray-300 hover:text-white font-bold text-lg">{skill}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. CAREER MAPPING */}
      <section className="w-full py-24 bg-white relative">
        <div className="w-full px-6 md:px-12 lg:px-24 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-4">Career Mapping</h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">See how your subjects translate directly into high-paying industry roles.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                subject: "Machine Learning + Math",
                skill: "Predictive Modeling",
                role: "Data Scientist",
                color: "from-blue-500 to-indigo-600"
              },
              {
                subject: "Big Data + SQL",
                skill: "Data Pipelines",
                role: "Data Engineer",
                color: "from-emerald-500 to-teal-600"
              },
              {
                subject: "Deep Learning + NLP",
                skill: "AI Architecture",
                role: "AI/ML Engineer",
                color: "from-purple-500 to-fuchsia-600"
              }
            ].map((path, idx) => (
              <div key={idx} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 text-center flex flex-col items-center group hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-xl">
                <div className="w-full bg-white rounded-xl p-4 border border-gray-200 mb-4 font-medium text-gray-700 shadow-sm">
                  {path.subject}
                </div>
                <ArrowRight className="text-gray-300 my-2 rotate-90 md:rotate-0" />
                <div className="w-full bg-white rounded-xl p-4 border border-gray-200 mb-4 font-medium text-gray-700 shadow-sm">
                  {path.skill}
                </div>
                <ArrowRight className="text-gray-300 my-2 rotate-90 md:rotate-0" />
                <div className={`w-full rounded-xl p-4 text-white font-bold text-lg bg-gradient-to-r ${path.color} shadow-md group-hover:scale-105 transition-transform`}>
                  {path.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROFESSIONAL ELECTIVES */}
      <section className="w-full py-24 bg-gray-50 relative border-t border-gray-100">
        <div className="w-full px-6 md:px-12 lg:px-24 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-2 md:mb-4">Professional Electives</h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-xl">Customize your degree by choosing specialized tracks that align with your career goals.</p>
            </div>
            <div className="flex gap-2 self-end md:self-auto">
              <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition-colors bg-gray-100">&larr;</button>
              <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition-colors bg-gray-100">&rarr;</button>
            </div>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 snap-x hide-scrollbar">
            {[
              { title: "Computer Vision", icon: Monitor, desc: "Image processing, object detection, and CNNs." },
              { title: "Blockchain Tech", icon: Layers, desc: "Decentralized systems, smart contracts." },
              { title: "Cyber Security", icon: Shield, desc: "Network security, cryptography, ethical hacking." },
              { title: "Quantum Computing", icon: Cpu, desc: "Quantum algorithms, qubits, cryptography." },
              { title: "IoT Analytics", icon: Cloud, desc: "Sensor data, edge computing, smart devices." }
            ].map((elective, idx) => (
              <div key={idx} className="shrink-0 w-72 md:w-80 bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all snap-start">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6">
                  <elective.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{elective.title}</h3>
                <p className="text-gray-600 text-sm">{elective.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SKILL DEVELOPMENT COURSES */}
      <section className="w-full py-24 bg-white relative">
        <div className="w-full px-6 md:px-12 lg:px-24 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-4">Skill Development Courses</h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">Practical, hands-on certification courses to boost your resume.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "MERN Stack Dev", badge: "High Demand", level: "Intermediate", icon: Code, color: "text-blue-500", bg: "bg-blue-50" },
              { title: "Power BI Pro", badge: "Analytics", level: "Beginner", icon: BarChart, color: "text-yellow-600", bg: "bg-yellow-50" },
              { title: "DevOps & Docker", badge: "Cloud", level: "Advanced", icon: Terminal, color: "text-blue-600", bg: "bg-blue-50" },
              { title: "Apache Spark", badge: "Big Data", level: "Advanced", icon: Database, color: "text-orange-500", bg: "bg-orange-50" },
              { title: "AWS Cloud Prac", badge: "Certification", level: "Beginner", icon: Cloud, color: "text-slate-700", bg: "bg-slate-100" }
            ].map((course, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-200 hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${course.bg} ${course.color}`}>
                    <course.icon size={24} />
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {course.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle size={14} /> {course.level}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. PROJECT JOURNEY */}
      <section className="w-full py-24 bg-indigo-900 relative overflow-hidden">
        <div className="w-full px-6 md:px-12 lg:px-24 text-center mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-16">The Project Journey</h2>
          
          <div className="flex flex-col md:flex-row justify-between items-center relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-indigo-700 -translate-y-1/2 z-0" />
            
            {[
              { step: "1", title: "Mini Projects", desc: "Small utility apps", icon: Code },
              { step: "2", title: "Hackathons", desc: "24-hr challenges", icon: Target },
              { step: "3", title: "Internships", desc: "Industry experience", icon: Briefcase },
              { step: "4", title: "Capstone", desc: "Major final project", icon: Rocket }
            ].map((milestone, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center mb-10 md:mb-0">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600 border-4 border-indigo-900 flex items-center justify-center text-white mb-4 shadow-xl">
                  <milestone.icon size={28} />
                </div>
                <h4 className="font-bold text-white text-lg">{milestone.title}</h4>
                <p className="text-indigo-300 text-sm">{milestone.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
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

      {/* ── APPENDED: SEMESTER-WISE SUBJECT BREAKDOWN ─────────────────── */}
      <section className="w-full py-24 bg-gray-50 border-t border-gray-100">
        <div className="w-full px-6 md:px-12 lg:px-24 mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-5">
              📋 {regulation} Regulation
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-4">Semester-wise Subject Details</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Click on any semester to view the complete list of subjects, skills covered, and mini projects for that term.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {R25_SEMESTERS.flatMap((year) =>
              year.semesters.map((sem) => {
                const key = `${year.year}-${sem.title}`;
                return (
                  <div key={key} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <button
                      onClick={() => setExpandedSem(expandedSem === key ? null : key)}
                      className="w-full flex items-center justify-between px-7 py-5 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm flex-shrink-0">
                          {sem.title.split(" ")[1]}
                        </div>
                        <div>
                          <span className="font-bold text-gray-900">{sem.title}</span>
                          <span className="ml-3 text-gray-400 text-sm">({year.year})</span>
                          <p className="text-gray-500 text-xs mt-0.5">{sem.subjects.length} subjects</p>
                        </div>
                      </div>
                      <ChevronDown
                        size={18}
                        className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${expandedSem === key ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {expandedSem === key && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden border-t border-gray-100"
                        >
                          <div className="px-7 py-6 grid md:grid-cols-2 gap-8">
                            {/* Subjects */}
                            <div>
                              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Subjects</h4>
                              <ul className="space-y-2.5">
                                {sem.subjects.map((subj, i) => (
                                  <li key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                                    <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs flex items-center justify-center flex-shrink-0">
                                      {i + 1}
                                    </div>
                                    {subj}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Skills & Projects */}
                            <div className="space-y-6">
                              <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Skills You'll Gain</h4>
                                <div className="flex flex-wrap gap-2">
                                  {sem.skills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold border border-indigo-100">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Mini Projects</h4>
                                <p className="text-gray-600 text-sm bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">{sem.projects}</p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
