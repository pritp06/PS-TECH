"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart2, Shield, Zap } from "lucide-react";
import { EASE_CUSTOM } from "@/lib/motion";

const HeroVisuals = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Central Floating Card - Product Focus */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE_CUSTOM }}
        className="relative w-full max-w-[400px] aspect-[4/3] glass rounded-3xl p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border border-white/10 z-10"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center">
            <Zap className="w-6 h-6 text-accent" />
          </div>
          <div>
            <div className="text-white font-bold">Product Velocity</div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Performance Metric</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-white/60">
              <span>Optimization</span>
              <span>98%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "98%" }}
                transition={{ delay: 1, duration: 1.5, ease: EASE_CUSTOM }}
                className="h-full bg-gradient-to-r from-accent to-accent-hover" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="text-[10px] text-white/40 uppercase mb-1 font-bold">Latency</div>
              <div className="text-xl font-bold text-white">12ms</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="text-[10px] text-white/40 uppercase mb-1 font-bold">Uptime</div>
              <div className="text-xl font-bold text-white">99.9%</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Layered Decorative Elements */}
      <div
        className="absolute top-0 right-0 w-48 glass-dark p-4 rounded-2xl border border-white/5 shadow-2xl z-20 animate-float-rotate"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="p-1.5 bg-green-500/20 rounded-lg">
            <Shield className="w-4 h-4 text-green-500" />
          </div>
          <span className="text-[10px] font-bold text-white/60 uppercase tracking-tighter">Security Grade A+</span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div 
              key={i}
              initial={{ height: 4 }}
              animate={{ height: [4, 12, 6, 14, 4] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.1,
                ease: "easeInOut" 
              }}
              className="w-1 bg-green-500/40 rounded-full"
            />
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-10 left-0 w-56 glass-dark p-5 rounded-2xl border border-white/5 shadow-2xl z-0 animate-float-slow"
      >
        <div className="text-[10px] text-white/40 uppercase mb-3 font-bold">System Status</div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <div className="h-1.5 w-full bg-white/10 rounded-full" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <div className="h-1.5 w-[60%] bg-white/10 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroVisuals;
