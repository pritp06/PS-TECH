"use client";

import React, { useState, useEffect } from "react";
import { X, Check, Zap, ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { TRANSITION_CINEMATIC, EASE_CUSTOM } from "@/lib/motion";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  color: string;
  details: {
    intro: string;
    problem: string;
    solution: string;
    tech: string[];
    features: string[];
    results: string;
  };
};

export const ProjectsInteractive = ({ projects }: { projects: Project[] }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedProject = projects.find(p => p.id === selectedId);

  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedId]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
        {projects.map((project, index) => (
          <div key={project.id} className="group cursor-pointer">
            <Reveal delay={index * 0.15} yOffset={40} width="100%">
              <motion.div 
                layoutId={`project-card-${project.id}`}
                onClick={() => setSelectedId(project.id)}
                whileHover={{ y: -10 }}
                transition={TRANSITION_CINEMATIC}
                className={`aspect-[16/11] bg-gradient-to-br ${project.color} rounded-[2.5rem] overflow-hidden mb-10 border border-white/5 relative shadow-2xl group-hover:shadow-accent/5 transition-shadow duration-700`}
              >
                <motion.div 
                  layoutId={`project-frame-${project.id}`}
                  whileHover={{ scale: 1.02 }}
                  transition={TRANSITION_CINEMATIC}
                  className="absolute inset-x-8 top-8 bottom-0 bg-[#0A0A0A] rounded-t-3xl border-x border-t border-white/10 overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)]"
                >
                  <div className="h-12 bg-white/[0.02] border-b border-white/5 flex items-center px-6 gap-2">
                    <div className="flex gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                    </div>
                  </div>
                  <div className="relative w-full h-full overflow-hidden">
                    <motion.div
                      layoutId={`project-image-${project.id}`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.2, ease: EASE_CUSTOM }}
                      className="w-full h-full"
                    >
                      <Image 
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={index < 2}
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>
                </motion.div>
              </motion.div>
            </Reveal>
            
            <div className="px-2">
              <Reveal delay={index * 0.15 + 0.1} yOffset={10}>
                <span className="text-[10px] font-bold text-accent uppercase tracking-[0.3em] mb-4 block">{project.category}</span>
              </Reveal>
              <Reveal delay={index * 0.15 + 0.2} yOffset={15}>
                <motion.h3 
                  layoutId={`project-title-${project.id}`}
                  className="text-3xl font-bold text-white mb-3 group-hover:text-accent transition-colors"
                >
                  {project.title}
                </motion.h3>
              </Reveal>
              <Reveal delay={index * 0.15 + 0.3} yOffset={20}>
                <motion.p 
                  layoutId={`project-desc-${project.id}`}
                  className="text-white/50 text-base leading-relaxed max-w-md"
                >
                  {project.description}
                </motion.p>
              </Reveal>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-2xl z-[100] cursor-zoom-out"
            />
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 md:p-12 pointer-events-none">
              <motion.div
                layoutId={`project-card-${selectedId}`}
                className="w-full max-w-6xl max-h-[90vh] bg-[#0A0A0A] rounded-[3rem] border border-white/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.8)] overflow-hidden pointer-events-auto relative flex flex-col"
              >
                <div className="absolute top-0 inset-x-0 h-20 px-8 flex items-center justify-between z-30 bg-gradient-to-b from-[#0A0A0A] to-transparent">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <motion.h4 layoutId={`project-title-${selectedId}`} className="text-white font-bold leading-none mb-1">{selectedProject.title}</motion.h4>
                      <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{selectedProject.category}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors group"
                  >
                    <X className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar pt-20">
                  <div className="relative w-full aspect-[21/9] overflow-hidden">
                    <motion.div layoutId={`project-image-${selectedId}`} className="w-full h-full">
                      <Image 
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        fill
                        className="object-cover"
                        loading="lazy"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                  </div>

                  <div className="max-w-4xl mx-auto px-8 md:px-12 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                      <div className="lg:col-span-2 space-y-12">
                        <motion.section
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Overview</h5>
                          <p className="text-2xl md:text-3xl font-bold text-white leading-tight mb-8">
                            {selectedProject.details.intro}
                          </p>
                          <div className="space-y-8 text-white/60 text-lg leading-relaxed">
                            <div>
                              <h6 className="text-white font-bold text-sm mb-3">The Problem</h6>
                              <p>{selectedProject.details.problem}</p>
                            </div>
                            <div>
                              <h6 className="text-white font-bold text-sm mb-3">Our Solution</h6>
                              <p>{selectedProject.details.solution}</p>
                            </div>
                          </div>
                        </motion.section>

                        <motion.section
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-white/5"
                        >
                          <div>
                            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Core Features</h5>
                            <ul className="space-y-4">
                              {selectedProject.details.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-3 text-white/70">
                                  <Check className="w-4 h-4 text-accent" />
                                  <span className="text-sm font-medium">{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Impact</h5>
                            <p className="text-white/80 text-sm leading-relaxed italic border-l-2 border-accent pl-6 py-2 bg-accent/5 rounded-r-xl">
                              "{selectedProject.details.results}"
                            </p>
                          </div>
                        </motion.section>
                      </div>

                      <aside className="space-y-12">
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 }}
                          className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5"
                        >
                          <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-8">Technologies</h5>
                          <div className="flex flex-wrap gap-2 mb-12">
                            {selectedProject.details.tech.map((t, i) => (
                              <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] text-white/60 font-bold uppercase tracking-wider">
                                {t}
                              </span>
                            ))}
                          </div>

                          <div className="space-y-6 pt-8 border-t border-white/5">
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Client</span>
                              <span className="text-xs text-white font-bold">Confidential Startup</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Timeline</span>
                              <span className="text-xs text-white font-bold">4 Months</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Role</span>
                              <span className="text-xs text-white font-bold">End-to-End Build</span>
                            </div>
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                        >
                          <button className="w-full py-4 bg-accent text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-accent-hover transition-all text-xs uppercase tracking-[0.2em] shadow-xl shadow-accent/20">
                            Visit Live Site
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </motion.div>
                      </aside>
                    </div>

                    <div className="mt-32 pt-16 border-t border-white/5 text-center">
                      <p className="text-white/40 mb-6 text-sm">Want to build something similar?</p>
                      <button className="px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-colors text-xs uppercase tracking-[0.2em]">
                        Start a Case Study
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
