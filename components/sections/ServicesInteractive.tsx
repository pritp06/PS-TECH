"use client";

import React, { useState } from "react";
import { X, Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { TRANSITION_CINEMATIC } from "@/lib/motion";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

type Service = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: {
    intro: string;
    features: string[];
    process: string[];
    tech: string[];
    outcome: string;
  };
};

export const ServicesInteractive = ({ services }: { services: Service[] }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedService = services.find(s => s.id === selectedId);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Reveal key={service.id} delay={0.1 * index} yOffset={30}>
            <motion.div
              layoutId={`card-${service.id}`}
              onClick={() => setSelectedId(service.id)}
              whileHover={{ y: -8 }}
              transition={TRANSITION_CINEMATIC}
              className="p-10 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-accent/20 transition-colors group relative overflow-hidden h-full cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent/20 transition-colors relative z-10"
              >
                {service.icon}
              </motion.div>
              
              <motion.h3 
                layoutId={`title-${service.id}`}
                className="text-xl font-bold mb-4 text-white group-hover:text-accent transition-colors relative z-10"
              >
                {service.title}
              </motion.h3>
              <motion.p 
                layoutId={`desc-${service.id}`}
                className="text-white/40 leading-relaxed text-sm relative z-10"
              >
                {service.description}
              </motion.p>

              <div className="mt-8 pt-8 border-t border-white/5 relative z-10 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0 flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 text-accent" />
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedService && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xl z-[100] cursor-zoom-out"
            />
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                layoutId={`card-${selectedId}`}
                className="w-full max-w-4xl max-h-[90vh] bg-[#0F0F0F] rounded-[2.5rem] border border-white/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.8)] overflow-hidden pointer-events-auto relative flex flex-col md:flex-row"
              >
                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors z-20 group"
                >
                  <X className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </button>

                <div className="flex-1 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, ...TRANSITION_CINEMATIC }}
                  >
                    <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-8">
                      {selectedService.icon}
                    </div>
                    <motion.h3 
                      layoutId={`title-${selectedId}`}
                      className="text-3xl md:text-4xl font-bold text-white mb-6"
                    >
                      {selectedService.title}
                    </motion.h3>
                    <motion.p 
                      layoutId={`desc-${selectedId}`}
                      className="text-white/60 text-lg mb-10 leading-relaxed"
                    >
                      {selectedService.details.intro}
                    </motion.p>

                    <div className="space-y-4 mb-10">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Core Features</h4>
                      {selectedService.details.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 group">
                          <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-accent" />
                          </div>
                          <span className="text-white/70 group-hover:text-white transition-colors">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div className="flex-1 bg-white/[0.02] border-l border-white/5 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, ...TRANSITION_CINEMATIC }}
                  >
                    <div className="mb-10">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Our Workflow</h4>
                      <div className="space-y-6">
                        {selectedService.details.process.map((step, i) => (
                          <div key={i} className="flex gap-4">
                            <span className="text-white/20 font-mono text-sm">0{i + 1}</span>
                            <span className="text-white/80">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-10">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedService.details.tech.map((t, i) => (
                          <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[11px] text-white/50 font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-8 border-t border-white/5">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-4">The Outcome</h4>
                      <p className="text-white/60 italic leading-relaxed text-sm">
                        "{selectedService.details.outcome}"
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
