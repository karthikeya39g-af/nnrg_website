"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  BrainCircuit, 
  Users, 
  Trophy, 
  MonitorPlay, 
  Handshake, 
  Rocket 
} from "lucide-react";

export default function About() {
  const sections = [
    {
      icon: GraduationCap,
      color: "text-brand-blue",
      bgColor: "bg-brand-blue/10",
      borderColor: "border-brand-blue/20",
      title: "Inception & Growth",
      content: "The Department of Data Science was established in the year 2021 with an initial intake of 60 students, which was later increased to 120 students in 2023 due to the growing demand in the field. Since its inception, the department has been progressing in strength, infrastructure, and academic excellence."
    },
    {
      icon: BrainCircuit,
      color: "text-brand-purple",
      bgColor: "bg-brand-purple/10",
      borderColor: "border-brand-purple/20",
      title: "Academic Programs",
      content: "The Department offers a four-year course of Bachelor’s Degree (B.Tech) in Data Science with the aim of equipping students with skills in data analytics, machine learning, artificial intelligence, and big data technologies. The Department strives for continuous improvement in teaching and learning methodologies."
    },
    {
      icon: Users,
      color: "text-brand-red",
      bgColor: "bg-brand-red/10",
      borderColor: "border-brand-red/20",
      title: "Expert Faculty",
      content: "The Department is known for its highly qualified faculty with expertise across domains like Artificial Intelligence, Machine Learning, Data Mining, Statistics, and Cloud Computing. Students are trained to handle real-world data challenges, ensuring they become industry-ready professionals."
    },
    {
      icon: Trophy,
      color: "text-brand-orange",
      bgColor: "bg-brand-orange/10",
      borderColor: "border-brand-orange/20",
      title: "Active Participation",
      content: "The department encourages students to actively participate in technical symposiums, workshops, hackathons, and research forums."
    },
    {
      icon: MonitorPlay,
      color: "text-brand-blue",
      bgColor: "bg-brand-blue/10",
      borderColor: "border-brand-blue/20",
      title: "State-of-the-Art Labs",
      content: "With state-of-the-art infrastructure, the Department has dedicated Data Science laboratories equipped with high-end computing systems and the latest software tools recommended by AICTE and industry standards. Students extensively use Python, R, TensorFlow, Hadoop, and other open-source technologies."
    },
    {
      icon: Handshake,
      color: "text-brand-purple",
      bgColor: "bg-brand-purple/10",
      borderColor: "border-brand-purple/20",
      title: "Industry Collaboration",
      content: "The Department also emphasizes industry collaboration by partnering with leading IT and Data Analytics firms to provide internships, expert lectures, and skill-development workshops. It maintains professional associations with reputed societies such as IEEE, ACM, and ISTE to encourage student and faculty engagement in global technical communities."
    }
  ];

  return (
    <div className="flex flex-col items-center bg-[#fafafc] min-h-screen pb-24 font-sans">
      {/* CREATIVE HEADER SECTION */}
      <section className="w-full pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex flex-col items-center justify-center min-h-[50vh]">
        {/* Abstract Colorful Background Elements */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-br from-brand-red/20 to-brand-purple/20 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-brand-blue/20 to-brand-purple/20 rounded-full blur-[80px] animate-pulse-slow delay-1000" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-6 text-brand-purple font-semibold tracking-wide uppercase text-xs sm:text-sm">
              <Rocket size={18} /> Discover Our Journey
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-black via-brand-purple to-brand-blue mb-6 md:mb-8 leading-tight">
              About The Department of <br className="hidden md:block" /> Data Science
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              Grooming the next generation of professionals to excel in the rapidly evolving world of data.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DYNAMIC CONTENT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`glass-card p-8 rounded-3xl border-2 ${section.borderColor} hover:shadow-2xl hover:shadow-${section.color.replace('text-', '')}/20 transition-all duration-300 bg-white/80 backdrop-blur-xl flex flex-col h-full`}
            >
              <div className={`w-16 h-16 rounded-2xl ${section.bgColor} flex items-center justify-center mb-6 shadow-inner`}>
                <section.icon className={`w-8 h-8 ${section.color}`} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed flex-grow">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* VISION BANNER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 w-full rounded-3xl overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-red opacity-90 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 p-12 md:p-20 text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Bridging the Gap Between <br className="hidden md:block" /> Academia and Industry
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-4xl mx-auto font-medium leading-relaxed">
              The teaching faculty is deeply committed to academic and research excellence, constantly updating themselves with emerging technologies to impart cutting-edge knowledge. With a vision to bridge the gap between academia and industry, the Department of Data Science is grooming the next generation of professionals to excel in the rapidly evolving world of data.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
