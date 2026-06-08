"use client";

import React from "react";
import { CheckCircle2, Star } from "lucide-react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { TRANSITION_CINEMATIC } from "@/lib/motion";

// Dynamically import reveal wrapper for optimized viewport performance
const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

/**
 * Competitive advantages and feature list
 */
const features = [
  "Fast performance",
  "SEO optimized",
  "Clean architecture",
  "Responsive design",
  "Scalable systems",
  "Modern UI/UX",
  "Clean codebase",
  "Production-ready quality",
];

const WhyUs = () => {
  return (
    <section className="py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Value Proposition Content */}
        <div>
          <Reveal yOffset={10}>
            <span className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">The Advantage</span>
          </Reveal>
          <Reveal yOffset={20} delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-gradient">Why PS-Tech?</h2>
          </Reveal>
          <Reveal yOffset={20} delay={0.2}>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-lg">
              We engineer digital products that solve real problems. Technical expertise ensures your product is built for the future.
            </p>
          </Reveal>
          
          {/* Trust Signal: Highlighted quality guarantee */}
          <Reveal yOffset={20} delay={0.3}>
            <div className="flex items-center gap-6 p-6 bg-white/[0.02] rounded-[2rem] border border-white/5">
              <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/10">
                <Star className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-white font-bold text-base mb-1">Quality Guaranteed</p>
                <p className="text-white/30 text-sm">We follow world-class industry standards for every line of code and pixel.</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Side: Feature Grid with interactive hover feedback */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <Reveal key={index} delay={index * 0.1} yOffset={10} width="100%">
              <motion.div
                whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.04)" }}
                className="flex items-center gap-4 p-5 bg-white/[0.02] rounded-2xl border border-white/5 transition-colors group"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold text-white/60 group-hover:text-white transition-colors">{feature}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
