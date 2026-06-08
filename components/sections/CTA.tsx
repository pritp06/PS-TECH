import React from "react";
import dynamic from "next/dynamic";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

const CTA = () => {
  return (
    <section className="py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal width="100%" yOffset={40}>
          <div
            className="relative rounded-[3rem] overflow-hidden p-12 md:p-24 text-center bg-white/[0.02] border border-white/5 shadow-2xl"
          >
            {/* Decorative layered glows using CSS keyframes instead of JS */}
            <div 
              className="absolute top-0 left-0 w-[400px] h-[400px] bg-accent/20 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-pulse-glow" 
            />
            <div 
              className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px] rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none animate-pulse-glow-alt" 
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <Reveal yOffset={20}>
                <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1] text-gradient">
                  Ready to build <br/> something iconic?
                </h2>
              </Reveal>
              <Reveal yOffset={20} delay={0.1}>
                <p className="text-lg md:text-xl text-white/50 mb-12 leading-relaxed max-w-xl mx-auto">
                  Let's turn your vision into a premium reality. Reach out today and start your journey with PS-Tech.
                </p>
              </Reveal>
              <Reveal yOffset={20} delay={0.2} width="100%">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <a 
                    href="mailto:pritpatel9416@gmail.com"
                    className="w-full sm:w-auto px-12 py-5 bg-white text-black font-bold rounded-2xl hover:bg-white/90 hover:scale-105 active:scale-95 transition-all text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-white/10"
                  >
                    Start Your Project
                  </a>
                  <a 
                    href="mailto:pritpatel9416@gmail.com"
                    className="w-full sm:w-auto px-12 py-5 bg-transparent text-white font-bold rounded-2xl border border-white/10 hover:bg-white/5 hover:scale-105 active:scale-95 transition-all text-[10px] uppercase tracking-[0.2em]"
                  >
                    Contact Us
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CTA;
