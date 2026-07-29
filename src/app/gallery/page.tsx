"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Image, Play, ChevronRight, ExternalLink } from "lucide-react";

const categories = ["All", "Academic", "Cultural", "Sports", "Technical", "Achievements"];

const galleryItems = [
  { title: "Smart India Hackathon 2024", category: "Technical", year: "2024", emoji: "💻", color: "from-blue-500 to-indigo-600", desc: "Students won national recognition at SIH 2024" },
  { title: "Annual Sports Meet 2024", category: "Sports", year: "2024", emoji: "🏆", color: "from-green-500 to-emerald-600", desc: "Inter-departmental sports championship" },
  { title: "Freshers Day Celebration", category: "Cultural", year: "2024", emoji: "🎭", color: "from-purple-500 to-pink-600", desc: "Grand welcome for the 2023-24 batch" },
  { title: "NBA Accreditation Visit", category: "Academic", year: "2024", emoji: "🎓", color: "from-amber-500 to-orange-600", desc: "Successful NBA peer team visit" },
  { title: "Annual Tech Fest — Innovision", category: "Technical", year: "2023", emoji: "🚀", color: "from-red-500 to-rose-600", desc: "Annual technical festival with 500+ participants" },
  { title: "NAAC Peer Team Visit", category: "Academic", year: "2023", emoji: "⭐", color: "from-yellow-500 to-amber-600", desc: "Institution received A+ grade from NAAC" },
  { title: "Cultural Night 2023", category: "Cultural", year: "2023", emoji: "🎵", color: "from-teal-500 to-cyan-600", desc: "Annual cultural extravaganza featuring student performances" },
  { title: "Placement Drive — TCS", category: "Achievements", year: "2023", emoji: "🏢", color: "from-indigo-500 to-blue-600", desc: "TCS campus placement drive - 85 students selected" },
  { title: "Research Conference 2023", category: "Academic", year: "2023", emoji: "📚", color: "from-slate-500 to-gray-600", desc: "National level research paper presentation event" },
  { title: "Cricket Tournament 2024", category: "Sports", year: "2024", emoji: "🏏", color: "from-lime-500 to-green-600", desc: "Inter-college cricket championship" },
  { title: "Workshop on AI & ML", category: "Technical", year: "2024", emoji: "🤖", color: "from-violet-500 to-purple-600", desc: "3-day hands-on workshop by industry experts" },
  { title: "Alumni Meet 2024", category: "Cultural", year: "2024", emoji: "🎊", color: "from-fuchsia-500 to-pink-600", desc: "Annual alumni homecoming event" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#fafafc]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2b4c] via-[#7C3AED]/70 to-[#E53935]/60 py-24 px-6">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Image size={16} /> Campus Life
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Gallery</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Glimpses of campus life, academic achievements, cultural celebrations, and student activities at NNRG.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                activeCategory === cat
                  ? "bg-brand-blue text-white shadow-md"
                  : "bg-white text-gray-600 shadow-sm border border-gray-100 hover:border-brand-blue/30 hover:text-brand-blue"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item, i) => (
            <motion.div
              key={`${item.title}-${i}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className={`relative h-40 bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                <div className="text-5xl">{item.emoji}</div>
                <div className="absolute top-3 right-3 px-2 py-1 bg-black/30 backdrop-blur-sm rounded-lg text-white text-xs font-medium">
                  {item.year}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={14} className="text-gray-800 ml-0.5" />
                  </div>
                </div>
              </div>
              {/* Info */}
              <div className="p-4">
                <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">{item.category}</span>
                <h3 className="font-bold text-gray-900 text-sm mt-1 mb-1 line-clamp-1">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link to official */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">View more photos and videos on the official NNRG website</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://www.nnrg.edu.in/events-gallery.php" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
              Events Gallery <ExternalLink size={16} />
            </a>
            <a href="https://www.nnrg.edu.in/media-gallery.php" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-brand-blue hover:text-brand-blue transition-colors">
              NNRG @ Media <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
