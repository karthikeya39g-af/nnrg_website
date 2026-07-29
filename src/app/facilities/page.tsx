"use client";

import React from "react";
import { motion } from "framer-motion";
import Book from "@/components/facilities/Book";
import { spreads, generatePagesFromSpreads } from "@/components/facilities/BookPages";
import { BookOpen, Wifi, Trophy, Home, Bus, UtensilsCrossed, Shield, Users, Leaf, ExternalLink, ChevronRight } from "lucide-react";

const campusFacilities = [
  {
    id: "library",
    icon: BookOpen,
    title: "Central Library",
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
    border: "border-brand-blue",
    desc: "The main aim of the Library is to provide necessary support for teaching, learning, and research activities by creating state-of-the-art infrastructure. The library has a vast collection of books, journals, e-books, and digital resources including NPTEL, DELNET, and INFLIBNET access.",
    stats: [{ label: "Books", value: "50,000+" }, { label: "Journals", value: "200+" }, { label: "E-resources", value: "1,00,000+" }],
    link: "https://nnrg.edu.in/central-library.php",
  },
  {
    id: "digital",
    icon: Wifi,
    title: "Digital Library",
    color: "text-brand-purple",
    bg: "bg-brand-purple/10",
    border: "border-brand-purple",
    desc: "Our digital library uses the latest technology for the prosperity of students. We provide access to a large number of journals over the internet. Students can access NPTEL video lectures, e-books, online databases, and research repositories 24×7.",
    stats: [{ label: "Online Journals", value: "3,000+" }, { label: "E-books", value: "5,000+" }, { label: "Video Lectures", value: "10,000+" }],
    link: "https://nnrg.edu.in/digital-library.php",
  },
  {
    id: "seminar",
    icon: Users,
    title: "Seminar Halls",
    color: "text-brand-red",
    bg: "bg-brand-red/10",
    border: "border-brand-red",
    desc: "Well-equipped seminar halls with modern audio-visual systems, projectors, and video conferencing facilities. These halls are used for conferences, workshops, guest lectures, and departmental events throughout the year.",
    stats: [{ label: "Capacity", value: "500 seats" }, { label: "AC Halls", value: "3" }, { label: "Mini Rooms", value: "10+" }],
    link: "https://nnrg.edu.in/seminar-hall.php",
  },
  {
    id: "sports",
    icon: Trophy,
    title: "Sports & Games",
    color: "text-brand-orange",
    bg: "bg-brand-orange/10",
    border: "border-brand-orange",
    desc: "NNRG believes in all-round development of students. The campus has extensive sports facilities including cricket ground, basketball court, volleyball court, badminton court, chess room, carrom, and indoor games areas.",
    stats: [{ label: "Sports Events/Year", value: "20+" }, { label: "Outdoor Courts", value: "5+" }, { label: "Indoor Games", value: "10+" }],
    link: "https://nnrg.edu.in/sports-and-games.php",
  },
  {
    id: "hostel",
    icon: Home,
    title: "Girls Hostel",
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
    border: "border-brand-blue",
    desc: "The campus hostel offers boarding facility for outstation candidates. The institution provides girls with round-the-clock security and emergency care with 24×7 supervision. The hostel provides comfortable accommodation with nutritious meals three times a day.",
    stats: [{ label: "Capacity", value: "300 students" }, { label: "Security", value: "24×7" }, { label: "Meals", value: "3 times/day" }],
    link: "https://nnrg.edu.in/girls-hostel.php",
  },
  {
    id: "transport",
    icon: Bus,
    title: "Transportation",
    color: "text-brand-purple",
    bg: "bg-brand-purple/10",
    border: "border-brand-purple",
    desc: "The campus is located about 17 km from Secunderabad and 10 km from Uppal Ring Road on the Warangal Highway. A good fleet of buses from almost all major areas in and around Hyderabad ensures easy and safe commute for students and staff.",
    stats: [{ label: "Buses", value: "30+" }, { label: "Routes", value: "25+" }, { label: "Coverage", value: "30 km radius" }],
    link: "https://nnrg.edu.in/transportation.php",
  },
  {
    id: "cafeteria",
    icon: UtensilsCrossed,
    title: "Cafeteria",
    color: "text-brand-red",
    bg: "bg-brand-red/10",
    border: "border-brand-red",
    desc: "The campus cafeteria provides hygienic and nutritious food at affordable prices. It offers a wide variety of vegetarian and non-vegetarian meals, snacks, and beverages. The cafeteria is supervised for hygiene and quality standards.",
    stats: [{ label: "Seating Capacity", value: "500+" }, { label: "Menu Items", value: "50+" }, { label: "Operating Hours", value: "7 AM – 9 PM" }],
    link: "https://nnrg.edu.in/cafeteria.php",
  },
  {
    id: "ncc-nss",
    icon: Shield,
    title: "NCC & NSS",
    color: "text-brand-orange",
    bg: "bg-brand-orange/10",
    border: "border-brand-orange",
    desc: "NNRG has active NCC and NSS units that help students develop discipline, leadership, and social responsibility. Students participate in camps, tree plantation drives, blood donation events, community services, and national-level events.",
    stats: [{ label: "NCC Cadets", value: "100+" }, { label: "NSS Volunteers", value: "200+" }, { label: "Annual Events", value: "15+" }],
    link: "https://nnrg.edu.in/national-cadet-crops.php",
  },
  {
    id: "clubs",
    icon: Leaf,
    title: "Student Clubs",
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
    border: "border-brand-blue",
    desc: "NNRG has a vibrant student club culture with clubs spanning technology, arts, literature, entrepreneurship, and social causes. These clubs organize hackathons, workshops, cultural events, and social drives throughout the year.",
    stats: [{ label: "Active Clubs", value: "15+" }, { label: "Events/Year", value: "50+" }, { label: "Student Members", value: "1000+" }],
    link: "https://nnrg.edu.in/clubs.php",
  },
];

export default function Facilities() {
  return (
    <div className="bg-[#1c1917]">
      {/* ── EXISTING BOOK SECTION ─────────────────────────────────────── */}
      <div className="relative min-h-screen overflow-hidden flex flex-col pt-16 pb-8 px-4 md:px-8">
        {/* 1. Wooden Desk Texture */}
        <div className="absolute inset-0 z-0 opacity-[0.15] bg-[url('https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=2000')] bg-cover bg-center mix-blend-multiply" />
        {/* 2. Ambient Warm Lighting */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-amber-600/10 rounded-full blur-[150px] z-0 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-orange-900/20 rounded-full blur-[150px] z-0 pointer-events-none" />
        {/* 3. Blurred Library Shelves */}
        <div className="absolute top-0 left-0 right-0 h-[40vh] z-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000')] bg-cover bg-bottom blur-sm" />
        {/* 4. Dust Particles */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj4KICA8ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjEiPgogICAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMSIgLz4KICAgIDxjaXJjbGUgY3g9IjE1MCIgY3k9IjI1MCIgcj0iMC41IiAvPgogICAgPGNpcmNsZSBjeD0iMzUwIiBjeT0iMTUwIiByPSIxLjUiIC8+CiAgICA8Y2lyY2xlIGN4PSIyNTAiIGN5PSIzNTAiIHI9IjEiIC8+CiAgPC9nPgo8L3N2Zz4=')] bg-repeat opacity-30 mix-blend-screen pointer-events-none" />

        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
          <Book autoOpenDelay={1500}>
            {generatePagesFromSpreads(spreads)}
          </Book>
        </div>
      </div>

      {/* ── NEW: CAMPUS FACILITIES SECTIONS ──────────────────────────── */}
      <div className="bg-white">
        {/* Section Header */}
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-bold mb-5">
              🏫 Campus Infrastructure
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">World-Class Campus Facilities</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Every facility at NNRG is designed to support your academic journey, personal growth, and overall well-being.
            </p>
          </motion.div>
        </div>

        {/* Facility Cards */}
        <div className="max-w-5xl mx-auto px-6 pb-20 space-y-8">
          {campusFacilities.map((facility, i) => (
            <motion.div
              key={facility.id}
              id={facility.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.04 }}
              className={`bg-white rounded-3xl shadow-md border-l-4 ${facility.border} overflow-hidden`}
            >
              <div className="grid md:grid-cols-3">
                {/* Icon Column */}
                <div className={`${facility.bg} p-8 flex flex-col items-center justify-center text-center`}>
                  <facility.icon className={facility.color} size={48} />
                  <h3 className="text-xl font-bold text-gray-900 mt-4 mb-5">{facility.title}</h3>
                  <div className="grid grid-cols-3 gap-2 w-full">
                    {facility.stats.map((stat, j) => (
                      <div key={j} className="bg-white/70 rounded-xl p-2.5 text-center">
                        <div className={`font-bold ${facility.color} text-xs leading-tight`}>{stat.value}</div>
                        <div className="text-gray-500 text-[10px] mt-0.5">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Content Column */}
                <div className="md:col-span-2 p-8 flex flex-col justify-center">
                  <p className="text-gray-600 leading-relaxed text-base mb-6">{facility.desc}</p>
                  <a
                    href={facility.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ${facility.bg} ${facility.color} font-semibold text-sm hover:opacity-80 transition-opacity w-fit`}
                  >
                    Learn More <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Quick Links */}
        <div className="bg-gray-50 py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">More Student Resources</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: "Anti-Ragging Cell", href: "https://nnrg.edu.in/anti-ragging-cell.php" },
                { label: "Women Cell", href: "https://nnrg.edu.in/women-cell.php" },
                { label: "Alumni Network", href: "https://nnrg.edu.in/alumni.php" },
                { label: "Grievance Redressal", href: "https://nnrg.edu.in/Grievance_and_Readdressalcell.php" },
                { label: "E-Content Facility", href: "https://nnrg.edu.in/e-ContentFacility.php" },
                { label: "NPTEL Local Chapter", href: "https://nptel.ac.in/LocalChapter/statistics/421/" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-blue/30 transition-all group"
                >
                  <span className="font-medium text-gray-800 text-sm group-hover:text-brand-blue transition-colors">{item.label}</span>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-brand-blue transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
