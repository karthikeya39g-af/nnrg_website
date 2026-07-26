"use client";

import React, { useState } from "react";
import Page from "./Page";
import { BookOpen, Monitor, Globe, Users, Database, CheckCircle, CarFront, Utensils, Heart, ShieldAlert, GraduationCap, MapPin, Wifi, ShieldCheck, Gamepad2, Search, Zap } from "lucide-react";
import { motion } from "framer-motion";

// Helper for Expandable Text
function ExpandableText({ summary, expanded }: { summary: string, expanded: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="text-left w-full my-6">
      <p className="text-gray-700 text-sm leading-relaxed mb-4 text-justify font-serif">
        {summary}
      </p>
      <motion.div 
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="text-gray-600 text-sm leading-relaxed mb-4 text-justify pb-2 border-l-2 border-[#d4af37] pl-4 italic">
          {expanded}
        </div>
      </motion.div>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-xs font-bold text-[#111e3b] hover:text-[#d4af37] transition-colors flex items-center gap-1 uppercase tracking-wider"
      >
        {isOpen ? "Close Details" : "Read More"} <span>{isOpen ? "↑" : "↓"}</span>
      </button>
    </div>
  );
}

// Spreads Data Structure
// Each object represents a visual spread. 
// When the book is rendered, Spread[i].right becomes the front of Page i, and Spread[i+1].left becomes the back of Page i.

export const spreads = [
  {
    // Spread 0 (Cover closed)
    left: null, // Never seen
    right: (
      <div className="w-full h-full bg-[#0a1224] flex flex-col items-center justify-center p-12 text-center shadow-[inset_-20px_0_50px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10 w-full h-full border-2 border-[#d4af37]/30 p-8 flex flex-col items-center justify-center">
            <div className="w-24 h-24 border border-[#d4af37] rounded-full flex items-center justify-center mb-12 bg-[#0a1224] shadow-[0_0_30px_rgba(212,175,55,0.1)]">
              <BookOpen className="text-[#d4af37]" size={36} strokeWidth={1} />
            </div>
            <h3 className="text-[#d4af37] text-sm tracking-[0.4em] uppercase mb-4 font-serif">NNRG</h3>
            <h1 className="text-3xl md:text-5xl font-serif text-[#f4ecd8] mb-4 tracking-wider leading-tight">
              Department of<br/>Data Science
            </h1>
            <div className="w-16 h-[1px] bg-[#d4af37] mb-8" />
            <h2 className="text-xl md:text-2xl text-[#d4af37]/80 font-light tracking-[0.2em] uppercase mb-16">
              Facilities Handbook
            </h2>
            <p className="mt-auto text-[#f4ecd8]/40 text-xs tracking-widest uppercase">
              Academic Year 2026
            </p>
        </div>
      </div>
    )
  },
  {
    // Spread 1 (Welcome)
    left: (
      <div className="w-full h-full bg-[#111e3b] p-0 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200')] bg-cover bg-center opacity-80 mix-blend-luminosity hover:scale-105 transition-transform duration-[10s]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111e3b] via-transparent to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="text-sm tracking-[0.3em] uppercase text-[#d4af37] mb-2 font-bold">01 / Welcome</p>
          <h2 className="text-4xl font-serif leading-tight">The Foundation of<br/>Innovation</h2>
        </div>
      </div>
    ),
    right: (
      <div className="w-full h-full bg-[#faf9f6] p-16 flex flex-col justify-center relative">
        <div className="absolute top-16 right-16 opacity-5"><BookOpen size={120} /></div>
        <h2 className="text-4xl font-serif font-bold text-[#111e3b] mb-8">
          Welcome to NNRG
        </h2>
        <div className="w-16 h-[2px] bg-[#d4af37] mb-8" />
        <p className="text-xl text-gray-800 font-serif italic mb-8 leading-relaxed">
          "Education is not just about classrooms, it's about the environment that inspires greatness."
        </p>
        <p className="text-gray-600 leading-loose text-sm text-justify">
          Discover a campus built for the future. From state-of-the-art computing laboratories to serene library reading halls, every facility at NNRG's Data Science Hub is designed to foster creativity, critical thinking, and technical excellence. Explore our handbook to see the environment that shapes tomorrow's leaders.
        </p>
      </div>
    )
  },
  {
    // Spread 2 (Central Library)
    left: (
      <div className="w-full h-full p-0 relative group overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-12 left-12">
            <h2 className="text-5xl font-serif text-white mb-4 shadow-sm">Central Library</h2>
            <p className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold">Knowledge Beyond Books</p>
        </div>
      </div>
    ),
    right: (
      <div className="w-full h-full bg-[#faf9f6] p-16 flex flex-col">
        <div className="flex justify-between items-center mb-12 pb-6 border-b border-gray-200">
           <h3 className="font-serif text-2xl text-[#111e3b]">Resources</h3>
           <span className="text-gray-400 font-serif italic">02</span>
        </div>
        
        <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
               <div className="text-4xl font-serif text-[#111e3b] mb-2">30,000+</div>
               <div className="text-xs tracking-widest uppercase text-gray-500">Physical Books</div>
            </div>
            <div>
               <div className="text-4xl font-serif text-[#111e3b] mb-2">600+</div>
               <div className="text-xs tracking-widest uppercase text-gray-500">Online Journals</div>
            </div>
        </div>

        <ExpandableText 
          summary="The NNRG Central Library spans over 1,400 square meters and is thoughtfully designed with separate sections for lending, reading, periodicals, and reference materials. It serves as the academic core of our institution."
          expanded={
            <div className="space-y-2">
              <p>Powered by the KOHA Library Management System, the library offers a fully computerized Online Public Access Catalogue (OPAC). As a DELNET institutional member, students can explore extensive academic resources from libraries across India.</p>
              <p>The reading hall provides a serene environment with a seating capacity of 300 students. Our collection includes not just textbooks, but rare reference materials, competitive exam guides (GATE, GRE), and hundreds of project reports and CDs.</p>
              <p>Borrowing privileges allow UG/PG students to borrow 3 books for 15 days, ensuring equitable access to resources.</p>
            </div>
          }
        />

        <div className="mt-auto grid grid-cols-2 gap-4">
          <div className="p-4 bg-white shadow-sm border border-gray-100 flex items-center gap-3">
             <Database className="text-[#d4af37]" size={20}/>
             <span className="text-xs uppercase font-bold tracking-wider text-gray-700">KOHA System</span>
          </div>
          <div className="p-4 bg-white shadow-sm border border-gray-100 flex items-center gap-3">
             <Globe className="text-[#d4af37]" size={20}/>
             <span className="text-xs uppercase font-bold tracking-wider text-gray-700">DELNET</span>
          </div>
        </div>
      </div>
    )
  },
  {
    // Spread 3 (Digital Library)
    left: (
      <div className="w-full h-full bg-[#111e3b] p-16 flex flex-col justify-center relative overflow-hidden">
        {/* Floating animated connections */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-[#d4af37]/20 rounded-full animate-ping" />
        <div className="absolute bottom-32 left-20 w-48 h-48 border border-[#d4af37]/10 rounded-full animate-pulse" />
        
        <Monitor className="text-[#d4af37] mb-8" size={48} strokeWidth={1} />
        <h2 className="text-4xl font-serif text-white mb-6">Digital Library</h2>
        <div className="w-12 h-[1px] bg-[#d4af37] mb-8" />
        <p className="text-white/70 text-sm leading-loose">
          A dedicated space equipped with high-speed internet and premium computing systems, designed specifically for research, digital certifications, and accessing global knowledge bases. 
          The Digital Library features 32 advanced workstations connected via a high-speed LAN and a dedicated 100Mbps leased line, ensuring seamless access to cloud resources.
        </p>
      </div>
    ),
    right: (
      <div className="w-full h-full bg-white p-16 flex flex-col justify-center">
         <div className="grid grid-cols-2 gap-8">
            {[
              { title: "IEEE Journals", desc: "Access to premium engineering research." },
              { title: "NPTEL", desc: "Expert video lectures from IITs." },
              { title: "J-Gate", desc: "E-journal gateway for rapid discovery." },
              { title: "Web OPAC", desc: "Intranet catalog access." }
            ].map((item, i) => (
               <div key={i} className="group cursor-pointer">
                  <div className="w-10 h-10 bg-[#faf9f6] rounded-full flex items-center justify-center mb-4 transition-colors group-hover:bg-[#111e3b]">
                     <CheckCircle size={16} className="text-[#d4af37]" />
                  </div>
                  <h4 className="font-serif font-bold text-[#111e3b] mb-2">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
               </div>
            ))}
         </div>
      </div>
    )
  },
  {
    // Spread 4 (Computing Labs)
    left: (
      <div className="w-full h-full bg-[#111e3b] p-0 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200')] bg-cover bg-center opacity-40 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1224] to-transparent" />
        <div className="absolute bottom-12 left-12">
          <h2 className="text-4xl font-serif text-white mb-4">Computing Labs</h2>
          <p className="text-[#d4af37] tracking-widest uppercase text-xs font-bold">Where Code Meets Innovation</p>
        </div>
      </div>
    ),
    right: (
      <div className="w-full h-full bg-[#faf9f6] p-16 flex flex-col justify-center relative">
         <div className="absolute top-16 right-16 opacity-5"><Monitor size={120} /></div>
         <h3 className="font-serif text-2xl text-[#111e3b] mb-8">State-of-the-Art Infrastructure</h3>
         <p className="text-gray-600 leading-loose text-sm text-justify mb-8">
           Our high-performance computing labs are equipped with the latest Linux and Windows environments, optimized for Data Science, AI training, and advanced programming.
         </p>
         <div className="grid grid-cols-2 gap-4">
            {["AI & ML Lab", "Data Analytics Lab", "Cloud Computing", "IoT Workstations"].map((lab, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white border border-gray-200 shadow-sm">
                <Zap size={16} className="text-[#d4af37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700">{lab}</span>
              </div>
            ))}
         </div>
      </div>
    )
  },
  {
    // Spread 5 (Seminar Hall)
    left: (
      <div className="w-full h-full bg-[#111e3b] p-16 flex flex-col justify-center">
         <Users className="text-[#d4af37] mb-8" size={48} strokeWidth={1} />
         <h2 className="text-4xl font-serif text-white mb-6">Seminar Halls &<br/>Auditorium</h2>
         <div className="w-12 h-[1px] bg-[#d4af37] mb-8" />
         <div className="grid grid-cols-2 gap-8">
            <div>
               <div className="text-3xl font-serif text-white mb-2">7</div>
               <div className="text-xs tracking-widest uppercase text-[#d4af37]">Seminar Halls</div>
            </div>
            <div>
               <div className="text-3xl font-serif text-white mb-2">500</div>
               <div className="text-xs tracking-widest uppercase text-[#d4af37]">Seat Capacity</div>
            </div>
         </div>
      </div>
    ),
    right: (
      <div className="w-full h-full p-0 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/20" />
      </div>
    )
  },
  {
    // Spread 6 (Transportation)
    left: (
      <div className="w-full h-full p-0 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111e3b] to-transparent" />
        <div className="absolute bottom-12 left-12">
          <h2 className="text-4xl font-serif text-white mb-4">Transportation</h2>
          <p className="text-[#d4af37] tracking-widest uppercase text-xs font-bold">Connecting the City to Campus</p>
        </div>
      </div>
    ),
    right: (
      <div className="w-full h-full bg-[#faf9f6] p-16 flex flex-col justify-center">
         <CarFront className="text-[#d4af37] mb-8" size={36} strokeWidth={1} />
         <h3 className="font-serif text-2xl text-[#111e3b] mb-8">Safe, Reliable, Convenient.</h3>
         <ExpandableText 
           summary="NNRG provides a comprehensive transportation network connecting the campus with major locations across Hyderabad."
           expanded={
             <div className="space-y-2">
               <p>Operating multiple buses across 12 major city routes, our transport system ensures punctuality and safety. We cover all major transit hubs in Hyderabad and Secunderabad.</p>
               <p>Our fleet is maintained to the highest safety standards. Features include experienced drivers, GPS tracking for real-time location updates, first-aid kits on every bus, and comfortable seating for a stress-free commute.</p>
             </div>
           }
         />
         <div className="mt-8 p-6 bg-white border border-gray-100 shadow-sm flex items-center justify-between">
            <span className="font-serif text-xl text-[#111e3b]">12 City Routes</span>
            <MapPin size={24} className="text-[#d4af37]" />
         </div>
      </div>
    )
  },
  {
    // Spread 7 (Cafeteria)
    left: (
      <div className="w-full h-full bg-[#faf9f6] p-16 flex flex-col justify-center relative">
         <div className="absolute top-16 left-16 opacity-5"><Utensils size={120} /></div>
         <h2 className="text-4xl font-serif text-[#111e3b] mb-8">Campus Cafeteria</h2>
         <div className="w-16 h-[2px] bg-[#d4af37] mb-8" />
         <p className="text-gray-600 leading-loose text-sm text-justify mb-8">
           A modern cafeteria serving fresh, hygienic, and nutritious meals that keep students energized throughout the day. With a variety of cuisines and spacious seating, it's the perfect place for great food and engaging conversations.
         </p>
         <div className="flex flex-wrap gap-2">
            {["Fresh Meals", "Hygienic Kitchen", "Coffee & Snacks", "Multiple Cuisines"].map((item, i) => (
              <span key={i} className="px-3 py-1 bg-white text-xs uppercase tracking-wider text-gray-700 border border-gray-200">{item}</span>
            ))}
         </div>
      </div>
    ),
    right: (
      <div className="w-full h-full p-0 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
      </div>
    )
  },
  {
    // Spread 8 (Girls Hostel)
    left: (
      <div className="w-full h-full p-0 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1200')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-12 left-12">
          <h2 className="text-4xl font-serif text-white mb-4">Girls Hostel</h2>
          <p className="text-[#d4af37] tracking-widest uppercase text-xs font-bold">A Home Away From Home</p>
        </div>
      </div>
    ),
    right: (
      <div className="w-full h-full bg-[#111e3b] p-16 flex flex-col justify-center text-white">
         <ShieldCheck className="text-[#d4af37] mb-8" size={36} strokeWidth={1} />
         <h3 className="font-serif text-2xl mb-8">Secure & Supportive</h3>
         <p className="text-white/70 leading-loose text-sm text-justify mb-12">
           Our girls' hostel offers modern facilities including 24×7 security, medical assistance, RO drinking water, and recreational spaces. We promote a safe and welcoming atmosphere that supports both academic and personal growth.
         </p>
         <div className="grid grid-cols-2 gap-y-6">
            {[
              { icon: Heart, label: "Medical Support" },
              { icon: ShieldAlert, label: "24/7 Security" },
              { icon: Wifi, label: "Internet Access" },
              { icon: Gamepad2, label: "Indoor Games" }
            ].map((Item, i) => (
              <div key={i} className="flex items-center gap-3">
                <Item.icon size={20} className="text-[#d4af37]" />
                <span className="text-xs uppercase tracking-widest text-white/90">{Item.label}</span>
              </div>
            ))}
         </div>
      </div>
    )
  },
  {
    // Spread 9 (NCC/NSS/AntiRagging Combined Overview)
    left: (
      <div className="w-full h-full bg-[#faf9f6] p-16 flex flex-col justify-center">
         <h2 className="text-4xl font-serif text-[#111e3b] mb-8">Campus Life &<br/>Discipline</h2>
         <div className="w-16 h-[2px] bg-[#d4af37] mb-12" />
         
         <div className="space-y-8">
            <div>
               <h4 className="font-serif text-xl text-[#111e3b] mb-2 flex items-center gap-2"><ShieldAlert size={18} className="text-[#d4af37]"/> NCC & NSS</h4>
               <p className="text-gray-600 text-sm leading-relaxed mb-2">Developing future leaders through discipline, physical fitness, and meaningful community service.</p>
               <p className="text-gray-600 text-sm leading-relaxed">Cadets participate in national camps, drill competitions, and defense training. The NSS unit actively organizes blood donation drives, tree plantation campaigns, and rural health awareness programs.</p>
            </div>
            <div>
               <h4 className="font-serif text-xl text-[#111e3b] mb-2 flex items-center gap-2"><Heart size={18} className="text-red-500"/> Anti-Ragging Cell</h4>
               <p className="text-gray-600 text-sm leading-relaxed mb-2">Zero tolerance policy ensuring a respectful and secure learning environment for every student.</p>
               <p className="text-gray-600 text-sm leading-relaxed">Strict adherence to UGC guidelines with a dedicated committee, surprise squad visits, and a 24/7 confidential helpline for immediate assistance.</p>
            </div>
         </div>
      </div>
    ),
    right: (
      <div className="w-full h-full p-0 relative overflow-hidden group bg-[#111e3b]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1200')] bg-cover bg-center opacity-30 mix-blend-luminosity transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-48 h-48 border border-[#d4af37]/30 rounded-full flex items-center justify-center">
              <div className="w-32 h-32 border border-[#d4af37]/60 rounded-full flex items-center justify-center">
                 <ShieldCheck size={48} className="text-[#d4af37]" strokeWidth={1} />
              </div>
           </div>
        </div>
      </div>
    )
  },
  {
    // Spread 10 (Thank You / Final)
    left: (
      <div className="w-full h-full p-16 flex flex-col justify-center items-center bg-[#faf9f6] border-r border-gray-200 text-center">
         <GraduationCap size={48} className="text-[#d4af37] mb-8" strokeWidth={1} />
         <h2 className="text-3xl font-serif text-[#111e3b] leading-relaxed mb-8">
           Ready to begin your journey<br/>in Data Science?
         </h2>
         <div className="flex gap-4">
           <button className="px-6 py-3 bg-[#111e3b] text-white text-xs uppercase tracking-widest hover:bg-[#1a2c56] transition-colors">
             Apply Now
           </button>
           <button className="px-6 py-3 border border-[#111e3b] text-[#111e3b] text-xs uppercase tracking-widest hover:bg-gray-50 transition-colors">
             Virtual Tour
           </button>
         </div>
      </div>
    ),
    right: (
      <div className="w-full h-full bg-[#0a1224] flex items-center justify-center shadow-[inset_20px_0_50px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-20 mix-blend-overlay"></div>
        <div className="w-32 h-32 border border-[#d4af37]/20 rounded-full flex items-center justify-center opacity-30">
          <BookOpen size={48} className="text-[#d4af37]" strokeWidth={1} />
        </div>
      </div>
    )
  }
];

export function generatePagesFromSpreads(spreadsArr: typeof spreads) {
  const pages = [];
  // For N spreads, we need N pages. 
  // Page i handles spreadsArr[i].right (front) and spreadsArr[i+1]?.left (back)
  for (let i = 0; i < spreadsArr.length; i++) {
    const isCover = i === 0 || i === spreadsArr.length - 1;
    pages.push(
      <Page
        key={i}
        isCover={isCover}
        front={spreadsArr[i].right}
        back={i + 1 < spreadsArr.length ? spreadsArr[i + 1].left : null}
      />
    );
  }
  return pages;
}
