"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { BookOpen, Monitor, Briefcase, Globe, Users, Building, Target, Lightbulb } from "lucide-react";

export default function WhyChoose() {
  const [isHorizPaused, setHorizPaused] = useState(false);
  const horizTimeoutRef = useRef<any>(null);

  const handleHorizClick = () => {
    setHorizPaused(true);
    if (horizTimeoutRef.current) clearTimeout(horizTimeoutRef.current);
    horizTimeoutRef.current = setTimeout(() => setHorizPaused(false), 7000);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#1a2b4c]">
      <style>{`
        @keyframes scroll-horizontal {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-scroll-horizontal {
          animation: scroll-horizontal 50s linear infinite;
        }
      `}</style>
      
      <section className="w-full py-24">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-cyan-300 mb-6">Why Choose Data Science at NNRG?</h2>
            <p className="text-lg text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Build the future with confidence. Experience a perfect blend of academic excellence, practical innovation, industry exposure, and career-focused learning designed to transform ambitious students into future-ready Data Science and AI professionals.
            </p>
          </motion.div>
        </div>

        <div className="relative w-full overflow-hidden py-12">
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#1a2b4c] to-transparent z-10 pointer-events-none hidden md:block" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#1a2b4c] to-transparent z-10 pointer-events-none hidden md:block" />

          <div
            className="flex gap-8 w-max px-8 animate-scroll-horizontal cursor-pointer"
            style={{ animationPlayState: isHorizPaused ? 'paused' : 'running' }}
            onClick={handleHorizClick}
          >
            {[
              {
                title: "Future-Ready Curriculum",
                desc: "Our curriculum is thoughtfully designed to bridge academic excellence with industry expectations. Students gain hands-on experience through real-world projects, modern technologies, and practical learning that prepares them to confidently solve tomorrow's challenges.",
                icon: BookOpen,
                color: "text-brand-purple",
                bg: "bg-brand-purple/5"
              },
              {
                title: "Beyond Classroom Learning",
                desc: "Learning at NNRG extends far beyond textbooks. Students actively participate in hackathons, technical workshops, research initiatives, internships, innovation clubs, and national competitions, helping them develop confidence, creativity, and leadership skills.",
                icon: Globe,
                color: "text-brand-blue",
                bg: "bg-brand-blue/5"
              },
              {
                title: "State-of-the-Art Infrastructure",
                desc: "Innovation begins with the right environment. Our campus features advanced computer laboratories, Linux-based systems, AI research facilities, smart classrooms, and high-speed computing resources that empower students to learn, build, and innovate.",
                icon: Monitor,
                color: "text-teal-600",
                bg: "bg-teal-50"
              },
              {
                title: "Industry-Driven Learning",
                desc: "Our programs are shaped with insights from industry experts to ensure students master the technologies companies demand. From Artificial Intelligence to Big Data and Cloud Computing, every course is focused on building practical, career-ready skills.",
                icon: Briefcase,
                color: "text-indigo-600",
                bg: "bg-indigo-50"
              },
              {
                title: "Research & Innovation Culture",
                desc: "Curiosity drives discovery. Students are encouraged to explore groundbreaking ideas through research projects, AI development, robotics, and innovation challenges, transforming classroom concepts into real-world solutions that create meaningful impact.",
                icon: Lightbulb,
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              },
              {
                title: "Expert Faculty & Mentorship",
                desc: "Behind every successful student is a dedicated mentor. Our experienced faculty combine academic excellence with industry knowledge, guiding students through technical learning, project development, research, and career preparation every step of the way.",
                icon: Users,
                color: "text-brand-purple",
                bg: "bg-brand-purple/5"
              },
              {
                title: "Strong Placement & Career Support",
                desc: "Your career journey begins from day one. Our dedicated Training & Placement Cell provides technical training, aptitude development, mock interviews, resume building, and industry mentorship, connecting students with leading recruiters and exciting career opportunities.",
                icon: Target,
                color: "text-brand-blue",
                bg: "bg-brand-blue/5"
              },
              {
                title: "A Campus That Inspires Growth",
                desc: "NNRG provides more than education—it offers an environment where students grow academically, professionally, and personally. With modern facilities, collaborative learning spaces, vibrant student communities, and innovation-driven activities, every learner is empowered to achieve their full potential.",
                icon: Building,
                color: "text-cyan-600",
                bg: "bg-cyan-50"
              },
              // Duplicate the array for seamless infinite scroll
              {
                title: "Future-Ready Curriculum",
                desc: "Our curriculum is thoughtfully designed to bridge academic excellence with industry expectations. Students gain hands-on experience through real-world projects, modern technologies, and practical learning that prepares them to confidently solve tomorrow's challenges.",
                icon: BookOpen,
                color: "text-brand-purple",
                bg: "bg-brand-purple/5"
              },
              {
                title: "Beyond Classroom Learning",
                desc: "Learning at NNRG extends far beyond textbooks. Students actively participate in hackathons, technical workshops, research initiatives, internships, innovation clubs, and national competitions, helping them develop confidence, creativity, and leadership skills.",
                icon: Globe,
                color: "text-brand-blue",
                bg: "bg-brand-blue/5"
              },
              {
                title: "State-of-the-Art Infrastructure",
                desc: "Innovation begins with the right environment. Our campus features advanced computer laboratories, Linux-based systems, AI research facilities, smart classrooms, and high-speed computing resources that empower students to learn, build, and innovate.",
                icon: Monitor,
                color: "text-teal-600",
                bg: "bg-teal-50"
              },
              {
                title: "Industry-Driven Learning",
                desc: "Our programs are shaped with insights from industry experts to ensure students master the technologies companies demand. From Artificial Intelligence to Big Data and Cloud Computing, every course is focused on building practical, career-ready skills.",
                icon: Briefcase,
                color: "text-indigo-600",
                bg: "bg-indigo-50"
              },
              {
                title: "Research & Innovation Culture",
                desc: "Curiosity drives discovery. Students are encouraged to explore groundbreaking ideas through research projects, AI development, robotics, and innovation challenges, transforming classroom concepts into real-world solutions that create meaningful impact.",
                icon: Lightbulb,
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              },
              {
                title: "Expert Faculty & Mentorship",
                desc: "Behind every successful student is a dedicated mentor. Our experienced faculty combine academic excellence with industry knowledge, guiding students through technical learning, project development, research, and career preparation every step of the way.",
                icon: Users,
                color: "text-brand-purple",
                bg: "bg-brand-purple/5"
              },
              {
                title: "Strong Placement & Career Support",
                desc: "Your career journey begins from day one. Our dedicated Training & Placement Cell provides technical training, aptitude development, mock interviews, resume building, and industry mentorship, connecting students with leading recruiters and exciting career opportunities.",
                icon: Target,
                color: "text-brand-blue",
                bg: "bg-brand-blue/5"
              },
              {
                title: "A Campus That Inspires Growth",
                desc: "NNRG provides more than education—it offers an environment where students grow academically, professionally, and personally. With modern facilities, collaborative learning spaces, vibrant student communities, and innovation-driven activities, every learner is empowered to achieve their full potential.",
                icon: Building,
                color: "text-cyan-600",
                bg: "bg-cyan-50"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="w-[85vw] sm:w-[400px] md:w-[500px] shrink-0 bg-[#f0f4ff] p-8 md:p-12 rounded-3xl hover:animate-float transition-transform hover:shadow-xl"
              >
                <div className="flex items-start gap-4 md:gap-5 mb-4 md:mb-6">
                  <item.icon className="text-[#1a2b4c] shrink-0 mt-1" size={32} />
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#1a2b4c]">{item.title}</h3>
                </div>
                <p className="text-gray-500 text-base sm:text-lg md:text-xl leading-relaxed sm:ml-12 md:ml-16">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
