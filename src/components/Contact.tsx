"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Brain, MapPin, Phone, Instagram, Linkedin, Command, Award, BookOpen, Building, X } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  
  const [applyData, setApplyData] = useState({ name: '', email: '', phone: '', course: '' });
  const [applyStatus, setApplyStatus] = useState('');

  const [tourData, setTourData] = useState({ name: '', email: '', date: '' });
  const [tourStatus, setTourStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Failed to send message.');
      }
    } catch (err) {
      console.error(err);
      setStatus('An error occurred.');
    }
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplyStatus('Submitting...');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(applyData)
      });
      if (res.ok) {
        setApplyStatus('Application submitted successfully!');
        setApplyData({ name: '', email: '', phone: '', course: '' });
        setTimeout(() => { setIsApplyModalOpen(false); setApplyStatus(''); }, 2000);
      } else {
        setApplyStatus('Failed to submit application.');
      }
    } catch (err) {
      console.error(err);
      setApplyStatus('An error occurred.');
    }
  };

  const handleTourSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTourStatus('Submitting...');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/tour`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tourData)
      });
      if (res.ok) {
        setTourStatus('Campus tour booked successfully!');
        setTourData({ name: '', email: '', date: '' });
        setTimeout(() => { setIsTourModalOpen(false); setTourStatus(''); }, 2000);
      } else {
        setTourStatus('Failed to book tour.');
      }
    } catch (err) {
      console.error(err);
      setTourStatus('An error occurred.');
    }
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-[#0a0f1d]">
      {/* CONTACT SECTION */}
      <section id="contact" className="w-full py-24 relative overflow-hidden flex flex-col items-center">
        {/* Animated Neural Network Background Effect */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40 pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="w-[800px] h-[800px] border border-brand-red/20 rounded-full absolute"
          />
          <motion.div 
            animate={{ rotate: -360 }} 
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="w-[600px] h-[600px] border border-brand-blue/20 rounded-full absolute border-dashed"
          />
          <div className="absolute w-[1px] h-[1000px] bg-gradient-to-b from-transparent via-brand-red/30 to-transparent rotate-45" />
          <div className="absolute w-[1px] h-[1000px] bg-gradient-to-b from-transparent via-brand-blue/30 to-transparent -rotate-45" />
        </div>

        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 flex flex-col md:flex-row items-center justify-center gap-3 drop-shadow-lg">
              <span>✨ Let's Build the</span> <span>Future Together</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 font-light tracking-wide">
              Connect with NNRG's Department of Data Science
            </p>
          </motion.div>

          {/* Interactive AI Core Layout */}
          <div className="w-full relative flex flex-col items-center mb-16">
            
            {/* Top Row: LinkedIn | AI Core | Instagram */}
            <div className="flex justify-between sm:justify-around lg:justify-between items-end w-full max-w-3xl mb-12 relative z-20">
              
              {/* LinkedIn */}
              <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center text-center cursor-pointer group">
                <a href="https://www.linkedin.com/in/nnrg-ds/" target="_blank" rel="noreferrer" className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-[#0077b5]/20 group-hover:border-[#0077b5]/50 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(0,119,181,0.4)]">
                    <Linkedin className="text-gray-400 group-hover:text-[#0077b5] transition-colors w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span className="text-gray-300 font-semibold tracking-wider text-[10px] sm:text-sm uppercase hidden sm:block">LinkedIn</span>
                </a>
              </motion.div>

              {/* AI Core (Center) */}
              <div className="flex flex-col items-center text-center relative z-30 transform translate-y-4 sm:translate-y-8">
                <div className="relative flex items-center justify-center">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} 
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute w-24 h-24 sm:w-32 sm:h-32 bg-brand-red/20 rounded-full blur-xl"
                  />
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    transition={{ duration: 0.5 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-brand-red to-brand-blue p-[2px] cursor-pointer shadow-[0_0_30px_rgba(239,68,68,0.5)] relative z-10"
                  >
                    <div className="w-full h-full bg-[#0a0f1d] rounded-full flex items-center justify-center">
                      <Brain className="text-white w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                  </motion.div>
                </div>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-blue font-bold tracking-widest text-sm sm:text-lg uppercase mt-3 sm:mt-4">AI Core</span>
                <span className="text-[10px] sm:text-xs text-brand-blue/70 uppercase tracking-widest mt-1 hidden sm:block">Neural Network</span>
              </div>

              {/* Instagram */}
              <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center text-center cursor-pointer group">
                <a href="https://www.instagram.com/datapirates_nnrg" target="_blank" rel="noreferrer" className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-[#E1306C]/20 group-hover:border-[#E1306C]/50 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(225,48,108,0.4)]">
                    <Instagram className="text-gray-400 group-hover:text-[#E1306C] transition-colors w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span className="text-gray-300 font-semibold tracking-wider text-[10px] sm:text-sm uppercase hidden sm:block">Instagram</span>
                </a>
              </motion.div>

            </div>

            {/* Bottom Row: Google Maps | Phone Number */}
            <div className="flex justify-between sm:justify-around lg:justify-between items-start w-full max-w-lg relative z-20">
              
              {/* Google Maps */}
              <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center text-center cursor-pointer group">
                <a href="https://maps.google.com/?q=NNRG+Institutions" target="_blank" rel="noreferrer" className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/50 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                    <MapPin className="text-gray-400 group-hover:text-emerald-500 transition-colors w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span className="text-gray-300 font-semibold tracking-wider text-[10px] sm:text-sm uppercase hidden sm:block">Google Maps</span>
                </a>
              </motion.div>

              {/* Phone Number */}
              <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center text-center cursor-pointer group">
                <a href="tel:+919985311103" className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                    <Phone className="text-gray-400 group-hover:text-indigo-500 transition-colors w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span className="text-gray-300 font-semibold tracking-wider text-[10px] sm:text-sm uppercase hidden sm:block">Phone Number</span>
                </a>
              </motion.div>

            </div>
          </div>

          {/* Quick Actions Moved Up */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 relative z-30 mb-16 w-full sm:w-auto px-4 sm:px-0">
            <motion.button onClick={() => setIsApplyModalOpen(true)} whileHover={{ scale: 1.05 }} className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-brand-red to-brand-blue text-white rounded-full font-bold shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] flex items-center gap-2 transition-all">
              <Award size={20} /> Apply Now
            </motion.button>
            <motion.a href="/brochure.pdf" download="NNRG_DataScience_Brochure.pdf" whileHover={{ scale: 1.05 }} className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-semibold flex items-center gap-2 transition-all backdrop-blur-md">
              <BookOpen size={20} /> Brochure
            </motion.a>
            <motion.button onClick={() => setIsTourModalOpen(true)} whileHover={{ scale: 1.05 }} className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-semibold flex items-center gap-2 transition-all backdrop-blur-md">
              <Building size={20} /> Campus Tour
            </motion.button>
          </div>

          {/* Floating Glass Contact Form (Doubt/Query) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-2xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[24px] md:rounded-[32px] p-6 sm:p-8 md:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative z-30 mb-8 md:mb-16"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-red/20 blur-3xl rounded-full pointer-events-none hidden md:block" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand-blue/20 blur-3xl rounded-full pointer-events-none hidden md:block" />
            
            <h3 className="text-xl sm:text-2xl font-bold mb-6 md:mb-8 text-white text-center font-poppins">Drop us a Doubt or Message</h3>
            <form className="space-y-4 md:space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <div>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all text-sm md:text-base" placeholder="Your Name" required />
                </div>
                <div>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-brand-blue focus:bg-white/10 transition-all text-sm md:text-base" placeholder="Your Email" required />
                </div>
              </div>
              <div>
                <textarea rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all resize-none text-sm md:text-base" placeholder="How can we build the future together?" required></textarea>
              </div>
              <button type="submit" disabled={status === 'Submitting...'} className="w-full py-3 sm:py-4 bg-gradient-to-r from-brand-red to-brand-blue text-white rounded-xl font-bold text-base sm:text-lg hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                {status === 'Submitting...' ? 'Sending...' : 'Send to AI Core'} <Command className="w-5 h-5" />
              </button>
              {status && <p className="text-center mt-4 text-white font-medium text-sm sm:text-base">{status}</p>}
            </form>
          </motion.div>

        </div>v>
      </section>

      {/* Apply Modal */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#0f172a] border border-white/10 rounded-2xl p-8 max-w-md w-full relative shadow-[0_0_50px_rgba(239,68,68,0.1)]">
            <button onClick={() => setIsApplyModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"><X size={24} /></button>
            <h3 className="text-2xl font-bold text-white mb-6">Apply Now</h3>
            <form onSubmit={handleApplySubmit} className="space-y-4">
              <input type="text" value={applyData.name} onChange={e => setApplyData({...applyData, name: e.target.value})} placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-brand-red focus:outline-none transition-all" required />
              <input type="email" value={applyData.email} onChange={e => setApplyData({...applyData, email: e.target.value})} placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-brand-red focus:outline-none transition-all" required />
              <input type="tel" value={applyData.phone} onChange={e => setApplyData({...applyData, phone: e.target.value})} placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-brand-red focus:outline-none transition-all" required />
              <input type="text" value={applyData.course} onChange={e => setApplyData({...applyData, course: e.target.value})} placeholder="Desired Course" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-brand-red focus:outline-none transition-all" required />
              <button type="submit" disabled={applyStatus === 'Submitting...'} className="w-full py-4 bg-gradient-to-r from-brand-red to-brand-blue text-white rounded-xl font-bold hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all">
                {applyStatus === 'Submitting...' ? 'Submitting...' : 'Submit Application'}
              </button>
              {applyStatus && <p className="text-center text-sm font-medium text-white mt-2">{applyStatus}</p>}
            </form>
          </motion.div>
        </div>
      )}

      {/* Tour Modal */}
      {isTourModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#0f172a] border border-white/10 rounded-2xl p-8 max-w-md w-full relative shadow-[0_0_50px_rgba(56,189,248,0.1)]">
            <button onClick={() => setIsTourModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"><X size={24} /></button>
            <h3 className="text-2xl font-bold text-white mb-6">Book Campus Tour</h3>
            <form onSubmit={handleTourSubmit} className="space-y-4">
              <input type="text" value={tourData.name} onChange={e => setTourData({...tourData, name: e.target.value})} placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-brand-blue focus:outline-none transition-all" required />
              <input type="email" value={tourData.email} onChange={e => setTourData({...tourData, email: e.target.value})} placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-brand-blue focus:outline-none transition-all" required />
              <input type="date" value={tourData.date} onChange={e => setTourData({...tourData, date: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 focus:border-brand-blue focus:outline-none transition-all" required />
              <button type="submit" disabled={tourStatus === 'Submitting...'} className="w-full py-4 bg-gradient-to-r from-brand-blue to-brand-red text-white rounded-xl font-bold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all">
                {tourStatus === 'Submitting...' ? 'Booking...' : 'Book Tour'}
              </button>
              {tourStatus && <p className="text-center text-sm font-medium text-white mt-2">{tourStatus}</p>}
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
