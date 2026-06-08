"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { TRANSITION_CINEMATIC } from "@/lib/motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ ...TRANSITION_CINEMATIC, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-[#0A0A0A]/40 backdrop-blur-xl border-b border-white/5 py-4" 
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-white flex items-center gap-2 group">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20"
          >
            <span className="text-white text-[10px] font-black">PS</span>
          </motion.div>
          <span className="group-hover:text-accent transition-colors">PS-Tech</span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {["Services", "Work", "Process"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onMouseEnter={() => setHoveredLink(item)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-4 py-2 text-[10px] font-bold text-white/50 hover:text-white transition-colors uppercase tracking-widest"
            >
              <span className="relative z-10">{item}</span>
              {hoveredLink === item && (
                <motion.div
                  layoutId="nav-hover"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  className="absolute inset-0 bg-white/5 rounded-lg -z-0"
                />
              )}
            </Link>
          ))}
        </div>

        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:pritpatel9416@gmail.com"
          className="px-6 py-2.5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-white/90 transition-colors shadow-2xl shadow-white/10"
        >
          Contact
        </motion.a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
