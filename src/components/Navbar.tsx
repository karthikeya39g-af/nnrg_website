"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown, Menu, X, ExternalLink, Search,
  MonitorSmartphone, Cpu, BarChart2, Radio, Zap, Settings,
  Pill, Briefcase, BookOpen, GraduationCap, FlaskConical,
  Library, Wifi, Trophy, Home, Bus, UtensilsCrossed,
  Shield, Users, Leaf, Globe, Calendar, ClipboardList, IndianRupee,
  ChevronRight, Info, Building, FileCheck, FileText, Image as ImageIcon
} from "lucide-react";
import { mainNav } from "@/data/nav";

/* ── Icon maps for mega-menus ─────────────────────────── */
const PROGRAM_ICONS: Record<string, React.ReactNode> = {
  CSE: <MonitorSmartphone size={18} />,
  "CSE (AI & ML)": <Cpu size={18} />,
  "CSE (Data Science)": <BarChart2 size={18} />,
  ECE: <Radio size={18} />,
  EEE: <Zap size={18} />,
  Mechanical: <Settings size={18} />,
  Civil: <Globe size={18} />,
  IT: <MonitorSmartphone size={18} />,
  "H&S": <BookOpen size={18} />,
  "School of Pharmacy": <Pill size={18} />,
  "School of Management (MBA)": <Briefcase size={18} />,
};

const FACILITY_ICONS: Record<string, React.ReactNode> = {
  "Central Library": <Library size={18} />,
  "Digital Library": <Wifi size={18} />,
  "Seminar Hall": <Users size={18} />,
  "Sports & Games": <Trophy size={18} />,
  "Girls Hostel": <Home size={18} />,
  Transportation: <Bus size={18} />,
  Cafeteria: <UtensilsCrossed size={18} />,
  "NCC / NSS": <Shield size={18} />,
  Clubs: <Leaf size={18} />,
};

/* ── Dropdown descriptions ────────────────────────────── */
const PROGRAM_DESCS: Record<string, string> = {
  CSE: "Core CS with software engineering",
  "CSE (AI & ML)": "Machine learning & deep learning",
  "CSE (Data Science)": "Big data, analytics & visualization",
  ECE: "VLSI, embedded & communications",
  EEE: "Power systems & renewable energy",
  Mechanical: "Thermal, CAD/CAM & robotics",
  Civil: "Structural & geotechnical",
  IT: "Cloud, networking & security",
  "H&S": "Mathematics, physics & humanities",
};

/* ── Generic icon helper for standard dropdowns ── */
const getGenericIcon = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes("about") || l.includes("vision")) return <Info size={16} />;
  if (l.includes("admin") || l.includes("desk")) return <Users size={16} />;
  if (l.includes("approvals") || l.includes("ugc") || l.includes("aicte") || l.includes("pci")) return <Shield size={16} />;
  if (l.includes("mandatory") || l.includes("regulation") || l.includes("aqar")) return <FileCheck size={16} />;
  if (l.includes("course") || l.includes("curriculum")) return <GraduationCap size={16} />;
  if (l.includes("admission")) return <Building size={16} />;
  if (l.includes("fee")) return <IndianRupee size={16} />;
  if (l.includes("calendar") || l.includes("time table")) return <Calendar size={16} />;
  if (l.includes("exam") || l.includes("result")) return <ClipboardList size={16} />;
  if (l.includes("committee") || l.includes("team") || l.includes("cell")) return <Users size={16} />;
  if (l.includes("placement") || l.includes("internship") || l.includes("record")) return <Briefcase size={16} />;
  if (l.includes("research") || l.includes("r&d") || l.includes("mou") || l.includes("iic") || l.includes("initiation")) return <FlaskConical size={16} />;
  if (l.includes("gallery")) return <ImageIcon size={16} />;
  if (l.includes("nirf") || l.includes("naac") || l.includes("nba")) return <Trophy size={16} />;
  if (l.includes("mail") || l.includes("erp") || l.includes("download") || l.includes("contact")) return <Globe size={16} />;
  return <ChevronRight size={16} />;
};

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  /* scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close on route change */
  useEffect(() => {
    setMobileOpen(false);
    setExpandedMobile(null);
    setActiveMenu(null);
  }, [pathname]);

  /* Escape key */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setActiveMenu(null); setMobileOpen(false); setSearchOpen(false); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* outside click */
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  const open = useCallback((label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(label);
  }, []);

  const close = useCallback(() => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 400);
  }, []);

  const keepOpen = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  /* ── Mega-menu: Programs ─── */
  const ProgramsMega = ({ item, index }: { item: typeof mainNav[0], index: number }) => {
    const allDepts = item.children?.flatMap((c) =>
      "children" in c && c.children ? c.children : [c]
    ) ?? [];
    return (
      <div
        className="absolute top-full left-1/2 -translate-x-1/2 z-[200]"
        style={{ paddingTop: '14px', paddingBottom: '15px', paddingLeft: '15px', paddingRight: '15px' }}
        onMouseEnter={keepOpen} onMouseLeave={close}
      >
        <div className="w-[680px] bg-white rounded-[18px] border border-[#E2E8F0] overflow-hidden"
          style={{ boxShadow: "0 15px 40px rgba(15,23,42,0.12)" }}>
          <div className="px-6 pt-5 pb-3 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-poppins font-bold text-[#1E293B] text-base">Programs Offered</h3>
              <p className="text-xs text-gray-400 mt-0.5">Click a department to explore faculty, labs & curriculum</p>
            </div>
            <Link href="/programs" data-nav-level="sub" data-parent-index={index} className="text-xs font-semibold text-[#2563EB] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/50 rounded px-1 py-0.5 flex items-center gap-1">
              View all <ChevronDown size={12} className="-rotate-90" />
            </Link>
          </div>
          <div className="p-4 grid grid-cols-3 gap-2">
            {allDepts.map((dept) => (
              <Link key={dept.href} href={dept.href} data-nav-level="sub" data-parent-index={index}
                className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#EFF6FF] focus:bg-[#EFF6FF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 transition-colors duration-150">
                <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#2563EB] flex-shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  {PROGRAM_ICONS[dept.label] ?? <GraduationCap size={16} />}
                </div>
                <div className="min-w-0">
                  <p className="text-[#1E293B] text-sm font-semibold leading-tight truncate">{dept.label}</p>
                  {PROGRAM_DESCS[dept.label] && (
                    <p className="text-gray-400 text-[11px] mt-0.5 leading-tight line-clamp-1">{PROGRAM_DESCS[dept.label]}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  };

  /* ── Mega-menu: Facilities ─── */
  const FacilitiesMega = ({ item, index }: { item: typeof mainNav[0], index: number }) => (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 z-[200]"
      style={{ paddingTop: '14px', paddingBottom: '15px', paddingLeft: '15px', paddingRight: '15px' }}
      onMouseEnter={keepOpen} onMouseLeave={close}
    >
      <div className="w-[520px] bg-white rounded-[18px] border border-[#E2E8F0] overflow-hidden"
        style={{ boxShadow: "0 15px 40px rgba(15,23,42,0.12)" }}>
        <div className="px-6 pt-5 pb-3 border-b border-gray-100">
          <h3 className="font-poppins font-bold text-[#1E293B] text-base">Campus Facilities</h3>
          <p className="text-xs text-gray-400 mt-0.5">World-class infrastructure for learning & growth</p>
        </div>
        <div className="p-4 grid grid-cols-3 gap-2">
          {item.children?.map((child) => (
            <Link key={child.href} href={child.href} data-nav-level="sub" data-parent-index={index}
              className="group flex items-center gap-2.5 p-3 rounded-xl hover:bg-[#EFF6FF] focus:bg-[#EFF6FF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 transition-colors duration-150">
              <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#2563EB] flex-shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                {FACILITY_ICONS[child.label] ?? <Globe size={14} />}
              </div>
              <span className="text-[#1E293B] text-sm font-medium truncate">{child.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );

  /* ── Standard floating dropdown ─── */
  const StandardDropdown = ({ item, index }: { item: typeof mainNav[0], index: number }) => {
    // If it has grandchildren or many items, use a wider 2-column layout
    const hasGrandchildren = item.children?.some(c => "children" in c && c.children);
    const totalItems = item.children?.length || 0;
    const isLarge = hasGrandchildren || totalItems > 5;
    
    // For dropdowns on the far right like "More" or "IQAC", keep them from overflowing
    const isRightSide = item.label === "More" || item.label === "IQAC" || item.label === "Research & Innovation";
    
    return (
      <div
        className={`absolute top-full ${isRightSide ? 'right-0' : 'left-1/2 -translate-x-1/2'} z-[200]`}
        style={{ paddingTop: '14px', paddingBottom: '15px', paddingLeft: '15px', paddingRight: '15px' }}
        onMouseEnter={keepOpen} onMouseLeave={close}
      >
        <div className={`${isLarge ? 'w-[520px]' : 'w-64'} bg-white rounded-[18px] border border-[#E2E8F0] overflow-hidden`}
          style={{ boxShadow: "0 15px 40px rgba(15,23,42,0.12)" }}>
          <div className={`p-4 ${isLarge ? 'grid grid-cols-2 gap-x-6 gap-y-1' : 'flex flex-col space-y-1'}`}>
            {item.children?.map((child) => {
              const isExt = child.href.startsWith("http");
              const hasGC = "children" in child && child.children;
              return (
                <div key={child.label} className={hasGC ? "col-span-1 mb-2" : ""}>
                  {hasGC ? (
                    <>
                      <p className="px-3 pt-2 pb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50 mb-1">{child.label}</p>
                      <div className="space-y-0.5">
                        {(child as any).children.map((gc: any) => (
                          <Link key={gc.href} href={gc.href} data-nav-level="sub" data-parent-index={index}
                            className="group flex items-center gap-2.5 px-3 py-2 text-sm text-[#1E293B] hover:text-[#2563EB] hover:bg-[#EFF6FF] focus:bg-[#EFF6FF] focus:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 rounded-xl transition-colors">
                            <span className="text-gray-400 group-hover:text-[#2563EB] transition-colors">{getGenericIcon(gc.label)}</span>
                            {gc.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : isExt ? (
                    <a href={child.href} target="_blank" rel="noopener noreferrer" data-nav-level="sub" data-parent-index={index}
                      className="group flex items-center justify-between px-3 py-2.5 text-sm text-[#1E293B] hover:text-[#2563EB] hover:bg-[#EFF6FF] focus:bg-[#EFF6FF] focus:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 rounded-xl transition-colors">
                      <div className="flex items-center gap-2.5">
                        <span className="text-gray-400 group-hover:text-[#2563EB] transition-colors">{getGenericIcon(child.label)}</span>
                        {child.label}
                      </div>
                      <ExternalLink size={12} className="text-gray-400" />
                    </a>
                  ) : (
                    <Link href={child.href} data-nav-level="sub" data-parent-index={index}
                      className="group flex items-center gap-2.5 px-3 py-2.5 text-sm text-[#1E293B] hover:text-[#2563EB] hover:bg-[#EFF6FF] focus:bg-[#EFF6FF] focus:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 rounded-xl transition-colors">
                      <span className="text-gray-400 group-hover:text-[#2563EB] transition-colors">{getGenericIcon(child.label)}</span>
                      {child.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const getDropdown = (item: typeof mainNav[0], index: number) => {
    if (!item.children || activeMenu !== item.label) return null;
    if (item.label === "Programs") return <ProgramsMega item={item} index={index} />;
    if (item.label === "Facilities") return <FacilitiesMega item={item} index={index} />;
    return <StandardDropdown item={item} index={index} />;
  };

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const isTop = target.getAttribute("data-nav-level") === "top";
    const isSub = target.getAttribute("data-nav-level") === "sub";

    if (!isTop && !isSub) return;

    if (e.key === "Escape") {
      e.preventDefault();
      setActiveMenu(null);
      const parentIndex = isSub ? target.getAttribute("data-parent-index") : target.getAttribute("data-index");
      const parentEl = document.querySelector(`[data-nav-level="top"][data-index="${parentIndex}"]`) as HTMLElement;
      parentEl?.focus();
      return;
    }

    if (e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      target.click();
      return;
    }

    if (isTop) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const currentIndex = parseInt(target.getAttribute("data-index") || "0");
        const nextIndex = e.key === "ArrowRight" 
          ? (currentIndex + 1) % mainNav.length 
          : (currentIndex - 1 + mainNav.length) % mainNav.length;
        
        const nextParentEl = document.querySelector(`[data-nav-level="top"][data-index="${nextIndex}"]`) as HTMLElement;
        nextParentEl?.focus();
        
        if (activeMenu) {
          const nextItem = mainNav[nextIndex];
          if (nextItem.children) {
            open(nextItem.label);
            setTimeout(() => {
              const firstSub = document.querySelector(`[data-nav-level="sub"][data-parent-index="${nextIndex}"]`) as HTMLElement;
              firstSub?.focus();
            }, 50);
          } else {
            setActiveMenu(null);
          }
        }
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const index = parseInt(target.getAttribute("data-index") || "0");
        const item = mainNav[index];
        if (item.children) {
          open(item.label);
          setTimeout(() => {
            const firstSub = document.querySelector(`[data-nav-level="sub"][data-parent-index="${index}"]`) as HTMLElement;
            firstSub?.focus();
          }, 50);
        }
      }
    } else if (isSub) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const parentIndex = target.getAttribute("data-parent-index");
        const subs = Array.from(document.querySelectorAll(`[data-nav-level="sub"][data-parent-index="${parentIndex}"]`)) as HTMLElement[];
        const subIndex = subs.indexOf(target);
        if (subIndex < subs.length - 1) {
          subs[subIndex + 1].focus();
        } else {
          // Last element reached -> exit menu to page
          setActiveMenu(null);
          target.blur();
        }
      }

      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const parentIndex = target.getAttribute("data-parent-index");
        const subs = Array.from(document.querySelectorAll(`[data-nav-level="sub"][data-parent-index="${parentIndex}"]`)) as HTMLElement[];
        const subIndex = subs.indexOf(target);
        if (subIndex > 0) {
          subs[subIndex - 1].focus();
        } else {
          // First element reached -> go back to parent
          setActiveMenu(null);
          const parentEl = document.querySelector(`[data-nav-level="top"][data-index="${parentIndex}"]`) as HTMLElement;
          parentEl?.focus();
        }
      }
    }
  }, [activeMenu, open]);

  return (
    <>
      {/* ═══════════════════ NAVBAR ═══════════════════ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-[0_4px_24px_rgba(15,23,42,0.18)]" : ""
      }`} style={{ background: "#0F172A" }}>

        {/* ── Top bar: Logo | Search | Actions ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
              <img src="/logo.jpeg" alt="NNRG Logo" className="h-9 w-auto rounded-md object-contain" />
              <span className="hidden sm:block font-poppins font-bold text-lg text-[#F8FAFC] tracking-tight">NNRG</span>
            </Link>

            {/* Search bar */}
            <div className={`hidden md:flex items-center flex-1 max-w-sm mx-4 transition-all duration-300`}>
              <div className="relative w-full">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search departments, programs, facilities…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-white/10 border border-white/10 rounded-xl text-[#F8FAFC] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#38BDF8] focus:bg-white/15 transition-all"
                />
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Mobile search */}
              <button onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Search size={18} />
              </button>
              {/* ERP */}
              <a href="https://nnrg.beessoftware.cloud/CloudilyaUnited" target="_blank" rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#2563EB] text-white text-sm font-semibold rounded-xl hover:bg-blue-500 transition-colors">
                ERP Login
              </a>
              {/* Mobile hamburger */}
              <button onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors" aria-label="Toggle menu">
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* ── Bottom bar: Nav items ── */}
        <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" onKeyDown={handleKeyDown}>
          <div className="flex items-center gap-1 h-11">
            {mainNav.map((item, index) => (
              <div key={item.label} className="relative h-full flex items-center"
                onMouseEnter={() => item.children && open(item.label)}
                onMouseLeave={close}
              >
                <Link href={item.href}
                  data-nav-level="top" data-index={index}
                  onFocus={() => item.children && open(item.label)}
                  onBlur={(e) => {
                    const nextTarget = e.relatedTarget as HTMLElement;
                    if (nextTarget && (nextTarget.getAttribute("data-nav-level") === "sub" || nextTarget.getAttribute("data-nav-level") === "top")) {
                      return; // Keyboard navigation handles closing, or the next top-level item handles opening
                    }
                    timeoutRef.current = setTimeout(() => setActiveMenu(null), 400);
                  }}
                  className={`relative flex items-center gap-1 px-3 h-full text-sm font-medium transition-colors duration-150 group focus:outline-none focus-visible:bg-white/10 rounded-lg ${
                    isActive(item.href) ? "text-white" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown size={13} className={`transition-transform duration-200 ${activeMenu === item.label ? "rotate-180" : ""}`} />
                  )}
                  {/* Active underline */}
                  <span className={`absolute bottom-0 left-2 right-2 h-[2px] bg-[#2563EB] rounded-t-full transition-all duration-200 ${
                    isActive(item.href) ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100"
                  }`} />
                </Link>

                {/* Dropdown with fade+slide animation */}
                <div className={`transition-all ease-out ${
                  activeMenu === item.label ? "opacity-100 translate-y-0 pointer-events-auto duration-[250ms]" : "opacity-0 -translate-y-2 pointer-events-none duration-[200ms]"
                }`}>
                  {getDropdown(item, index)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile search bar */}
        {searchOpen && (
          <div className="md:hidden px-4 pb-3 border-t border-white/10 pt-3">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input type="text" placeholder="Search…" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#38BDF8]" />
            </div>
          </div>
        )}

        {/* ═══════════════════ MOBILE DRAWER ═══════════════════ */}
        {mobileOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#0F172A] border-t border-white/10 max-h-[80vh] overflow-y-auto lg:hidden shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
            <div className="px-3 py-3 space-y-0.5">
              {mainNav.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setExpandedMobile(expandedMobile === item.label ? null : item.label)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                          expandedMobile === item.label ? "text-white bg-white/10" : "text-gray-300 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {item.label}
                        <ChevronDown size={15} className={`transition-transform duration-200 ${expandedMobile === item.label ? "rotate-180" : ""}`} />
                      </button>
                      {expandedMobile === item.label && (
                        <div className="ml-3 mt-0.5 border-l border-white/10 pl-3 space-y-0.5 pb-2">
                          {item.children.map((child) => {
                            const isExt = child.href.startsWith("http");
                            const hasGC = "children" in child && child.children;
                            return (
                              <div key={child.label}>
                                {hasGC ? (
                                  <>
                                    <p className="px-3 pt-2 pb-0.5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">{child.label}</p>
                                    {(child as any).children.map((gc: any) => (
                                      <Link key={gc.href} href={gc.href} onClick={() => setMobileOpen(false)}
                                        className="block px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg">
                                        {gc.label}
                                      </Link>
                                    ))}
                                  </>
                                ) : isExt ? (
                                  <a href={child.href} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center justify-between px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg">
                                    {child.label} <ExternalLink size={11} />
                                  </a>
                                ) : (
                                  <Link href={child.href} onClick={() => setMobileOpen(false)}
                                    className="block px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg">
                                    {child.label}
                                  </Link>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link href={item.href} onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        isActive(item.href) ? "text-white bg-[#2563EB]/20 border-l-2 border-[#2563EB] pl-3" : "text-gray-300 hover:text-white hover:bg-white/5"
                      }`}>
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-white/10 mt-2">
                <a href="https://nnrg.beessoftware.cloud/CloudilyaUnited" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#2563EB] text-white font-semibold rounded-xl text-sm hover:bg-blue-500 transition-colors">
                  ERP Login <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* OVERLAY */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
      )}


    </>
  );
}
