import React from "react";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Reveal from "../Reveal";

// Dynamically import complex client-side visuals to optimize initial page load
const HeroVisuals = dynamic(() => import("./HeroVisuals"), { ssr: false });

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Layer: Subtle grid pattern */}
      <div 
        className="absolute inset-0 grid-background pointer-events-none opacity-15" 
      />
      
      {/* Background Layer: Atmospheric radial glow for depth */}
      <div 
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] radial-glow pointer-events-none hidden md:block opacity-20" 
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side: Staggered Content Entrance */}
        <div>
          {/* Availability Badge */}
          <Reveal delay={0.1} yOffset={20}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
              </span>
              Available for Q2 2026
            </div>
          </Reveal>
          
          {/* Main Headline */}
          <Reveal delay={0.2} yOffset={20}>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05] text-gradient">
              We build <span className="text-accent">modern</span> products that grow businesses.
            </h1>
          </Reveal>
          
          {/* Subheadline */}
          <Reveal delay={0.3} yOffset={20}>
            <p className="text-base md:text-lg text-foreground-muted mb-10 max-w-lg leading-relaxed">
              Design, development, and scalable digital products for startups and modern businesses who want to lead their industry.
            </p>
          </Reveal>

          {/* Primary & Secondary CTAs */}
          <Reveal delay={0.4} yOffset={20}>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="mailto:pritpatel9416@gmail.com"
                className="px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group text-sm shadow-lg shadow-accent/20"
              >
                Start Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#work"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold transition-transform hover:scale-105 active:scale-95 flex items-center justify-center text-sm"
              >
                View Work
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Side: Interactive Floating UI Visuals (Desktop Only) */}
        <div className="relative h-[600px] hidden lg:block">
          <HeroVisuals />
        </div>
      </div>
    </section>
  );
};

export default Hero;
