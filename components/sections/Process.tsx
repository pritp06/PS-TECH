import React from "react";
import dynamic from "next/dynamic";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Deep dive into your goals, audience, and market path.",
  },
  {
    number: "02",
    title: "Design",
    description: "Crafting premium user experiences and visual identities.",
  },
  {
    number: "03",
    title: "Development",
    description: "Building with a focus on performance and clean code.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Final optimization and deployment to production.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-32 overflow-hidden bg-[#0A0A0A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <Reveal yOffset={10}>
            <span className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Execution</span>
          </Reveal>
          <Reveal yOffset={20} delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-gradient">Methodical precision.</h2>
          </Reveal>
          <Reveal yOffset={20} delay={0.2}>
            <p className="text-white/50 text-lg max-w-xl">
              A structured approach to turning ideas into high-end digital products that lead their categories.
            </p>
          </Reveal>
        </div>

        <div className="relative">
          {/* Animated Progress Line via Reveal */}
          <div className="absolute top-8 left-0 w-full h-[1px] bg-white/5 hidden lg:block" />
          <Reveal width="100%" yOffset={0}>
            <div 
              className="absolute top-8 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent hidden lg:block"
            />
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <Reveal key={index} delay={index * 0.15} yOffset={30}>
                <div 
                  className="relative z-10 group hover:-translate-y-2 transition-transform duration-700 ease-out"
                >
                  <div className="relative mb-10">
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div 
                      className="relative bg-[#0A0A0A] w-16 h-16 border border-white/10 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 shadow-2xl group-hover:border-accent/60 transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-accent/20 group-hover:to-transparent"
                    >
                      <span className="text-accent font-mono text-lg font-bold group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all duration-500">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <div className="text-center lg:text-left">
                    <h3 className="text-xl font-bold mb-4 text-white group-hover:text-accent transition-colors duration-500">
                      {step.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
