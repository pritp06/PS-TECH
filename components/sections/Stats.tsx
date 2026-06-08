import React from "react";
import dynamic from "next/dynamic";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

const stats = [
  { label: "Projects Delivered", value: "24+" },
  { label: "Success Rate", value: "100%" },
  { label: "Technical Support", value: "24/7" },
  { label: "Active Retainers", value: "12" },
];

const Stats = () => {
  return (
    <section className="py-24 border-b border-white/5 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24">
          {stats.map((stat, index) => (
            <Reveal key={index} delay={index * 0.1} yOffset={20}>
              <div
                className="text-center lg:text-left group hover:-translate-y-1 transition-transform duration-700 ease-out cursor-default"
              >
                <div className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter group-hover:text-accent transition-colors duration-500">
                  {stat.value}
                </div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] group-hover:text-white/60 transition-colors duration-500">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
