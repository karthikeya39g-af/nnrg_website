"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Monitor, Briefcase, Users, Target, Lightbulb, ArrowRight } from "lucide-react";

export default function Showcase() {
  const [isVertPaused, setVertPaused] = useState(false);
  const vertTimeoutRef = useRef<any>(null);

  const handleVertClick = () => {
    setVertPaused(true);
    if (vertTimeoutRef.current) clearTimeout(vertTimeoutRef.current);
    vertTimeoutRef.current = setTimeout(() => setVertPaused(false), 7000);
  };

  return (
    <>
      <style>{`
        @keyframes scroll-vertical {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        .animate-scroll-vertical {
          animation: scroll-vertical 35s linear infinite;
        }
      `}</style>

      {/* SHOWCASE SECTION */}
      <section id="showcase" className="w-full py-24 relative bg-gradient-to-b from-white to-[#F5F3FF] overflow-hidden">
        {/* Background mesh/particle effects */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-brand-purple/20 blur-[100px] rounded-full mix-blend-multiply"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-brand-blue/20 blur-[100px] rounded-full mix-blend-multiply"></div>
        </div>

        <div className="w-full px-6 md:px-12 lg:px-16 xl:px-24 relative z-10 flex flex-col lg:flex-row gap-16 items-center lg:items-stretch">
          {/* Left Column (Sticky) */}
          <div className="lg:w-[40%] xl:w-[35%] relative">
            <div className="lg:sticky lg:top-32 lg:h-max">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-poppins text-brand-black leading-tight mb-4">
                  Department of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">Data Science</span>
                </h2>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-6">
                  Transforming Data into Intelligence, Innovation into Impact
                </h3>
                <p className="text-base sm:text-lg text-gray-600 font-inter leading-relaxed mb-8 md:mb-10">
                  At NNRG, the Department of Data Science is dedicated to preparing the next generation of technology leaders. Our curriculum blends academic excellence with real-world experience, enabling students to master Artificial Intelligence, Machine Learning, Big Data Analytics, Cloud Computing, and modern software technologies. Through advanced laboratories, industry collaborations, research-driven learning, and project-based education, students gain the knowledge and confidence to solve real-world challenges and build successful careers in the rapidly evolving digital world.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <motion.button 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto justify-center px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-brand-purple to-brand-blue text-white rounded-xl font-semibold shadow-lg shadow-brand-purple/30 flex items-center gap-2 text-base md:text-lg"
                  >
                    Explore Department <ArrowRight size={22} />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto justify-center px-6 py-3 md:px-8 md:py-4 bg-white text-brand-black border border-gray-200 rounded-xl font-semibold hover:border-brand-purple hover:text-brand-purple transition-all text-base md:text-lg flex items-center"
                  >
                    Download Brochure
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column (Auto-Rolling Vertical Marquee) */}
          <div className="lg:w-[60%] xl:w-[65%] h-[600px] lg:h-[800px] overflow-hidden relative rounded-[24px] md:rounded-[40px]" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)' }}>
            <div
              className="flex flex-col gap-6 md:gap-12 w-full animate-scroll-vertical cursor-pointer"
              style={{ animationPlayState: isVertPaused ? 'paused' : 'running' }}
              onClick={handleVertClick}
            >
              {[
                {
                  title: "Industry-Focused Curriculum",
                  desc: "Our curriculum is designed in collaboration with industry trends, combining strong theoretical foundations with hands-on projects. Students learn modern technologies that prepare them for the future of AI, Data Science, and intelligent computing.",
                  img: "/images/card1.png",
                  icon: Target,
                  textColor: "text-brand-red",
                  bgColor: "bg-brand-red/10"
                },
                {
                  title: "Advanced Computing Labs",
                  desc: "Experience learning in cutting-edge laboratories equipped with over 400 Linux systems, high-performance computing resources, and specialized AI & Machine Learning environments that encourage experimentation and innovation.",
                  img: "/images/card2.png",
                  icon: Monitor,
                  textColor: "text-brand-blue",
                  bgColor: "bg-brand-blue/10"
                },
                {
                  title: "Research & Innovation",
                  desc: "Innovation is at the heart of our department. Students actively participate in research, hackathons, AI projects, robotics development, and technical competitions, transforming creative ideas into impactful solutions.",
                  img: "/images/card3.png",
                  icon: Lightbulb,
                  textColor: "text-brand-purple",
                  bgColor: "bg-brand-purple/10"
                },
                {
                  title: "Expert Faculty & Mentorship",
                  desc: "Learn from experienced faculty members who combine academic excellence with industry knowledge. Personalized mentorship, technical guidance, and continuous support help students grow both professionally and personally.",
                  img: "/images/card4.png",
                  icon: Users,
                  textColor: "text-indigo-600",
                  bgColor: "bg-indigo-600/10"
                },
                {
                  title: "Career & Placement Excellence",
                  desc: "From internships to campus placements, our Training & Placement Cell equips students with technical skills, interview preparation, and industry exposure, connecting them with leading recruiters and exciting career opportunities.",
                  img: "/images/card5.png",
                  icon: Briefcase,
                  textColor: "text-emerald-600",
                  bgColor: "bg-emerald-600/10"
                },
                // Duplicate for seamless scroll loop
                {
                  title: "Industry-Focused Curriculum",
                  desc: "Our curriculum is designed in collaboration with industry trends, combining strong theoretical foundations with hands-on projects. Students learn modern technologies that prepare them for the future of AI, Data Science, and intelligent computing.",
                  img: "/images/card1.png",
                  icon: Target,
                  textColor: "text-brand-red",
                  bgColor: "bg-brand-red/10"
                },
                {
                  title: "Advanced Computing Labs",
                  desc: "Experience learning in cutting-edge laboratories equipped with over 400 Linux systems, high-performance computing resources, and specialized AI & Machine Learning environments that encourage experimentation and innovation.",
                  img: "/images/card2.png",
                  icon: Monitor,
                  textColor: "text-brand-blue",
                  bgColor: "bg-brand-blue/10"
                },
                {
                  title: "Research & Innovation",
                  desc: "Innovation is at the heart of our department. Students actively participate in research, hackathons, AI projects, robotics development, and technical competitions, transforming creative ideas into impactful solutions.",
                  img: "/images/card3.png",
                  icon: Lightbulb,
                  textColor: "text-brand-purple",
                  bgColor: "bg-brand-purple/10"
                },
                {
                  title: "Expert Faculty & Mentorship",
                  desc: "Learn from experienced faculty members who combine academic excellence with industry knowledge. Personalized mentorship, technical guidance, and continuous support help students grow both professionally and personally.",
                  img: "/images/card4.png",
                  icon: Users,
                  textColor: "text-indigo-600",
                  bgColor: "bg-indigo-600/10"
                },
                {
                  title: "Career & Placement Excellence",
                  desc: "From internships to campus placements, our Training & Placement Cell equips students with technical skills, interview preparation, and industry exposure, connecting them with leading recruiters and exciting career opportunities.",
                  img: "/images/card5.png",
                  icon: Briefcase,
                  textColor: "text-emerald-600",
                  bgColor: "bg-emerald-600/10"
                }
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 backdrop-blur-xl rounded-[24px] md:rounded-[40px] p-6 sm:p-8 md:p-10 shadow-[0_20px_40px_rgb(0,0,0,0.08)] border border-white/60 hover:border-brand-purple/40 transition-all overflow-hidden flex flex-col md:flex-row gap-6 md:gap-10 items-center w-full group"
                >
                  <div className="w-full md:w-[45%] aspect-[4/3] rounded-[16px] md:rounded-[32px] overflow-hidden relative shrink-0">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                  </div>

                  <div className="w-full md:w-[55%] flex flex-col items-start">
                    <div className={`mt-1 p-3 md:p-5 rounded-2xl md:rounded-3xl ${card.bgColor} ${card.textColor} transition-colors mb-4 md:mb-6`}>
                      <card.icon className="w-6 h-6 md:w-9 md:h-9" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-poppins text-gray-900 mb-3 md:mb-4">{card.title}</h3>
                      <p className="text-sm sm:text-base md:text-xl text-gray-600 font-inter leading-relaxed mb-4 md:mb-6">{card.desc}</p>
                      <a href="#" className={`inline-flex items-center gap-2 text-base sm:text-lg md:text-xl font-bold hover:gap-4 transition-all ${card.textColor}`}>
                        Learn More <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
