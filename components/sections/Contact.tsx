import React from "react";
import { Send, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import { ContactForm } from "./ContactForm";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left Side: Content */}
          <div>
            <Reveal yOffset={10}>
              <span className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Get in Touch</span>
            </Reveal>
            <Reveal yOffset={20} delay={0.1}>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-gradient">
                Ready to build <br/> your <span className="text-accent">vision</span>?
              </h2>
            </Reveal>
            <Reveal yOffset={20} delay={0.2}>
              <p className="text-white/50 text-lg leading-relaxed mb-12 max-w-md">
                Let's discuss your project. Whether you're starting from scratch or scaling an existing product, we're here to help.
              </p>
            </Reveal>

            <Reveal yOffset={20} delay={0.3}>
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/40 transition-colors">
                    <Send className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Email Us</p>
                    <a href="mailto:pritpatel9416@gmail.com" className="text-white font-bold hover:text-accent transition-colors">pritpatel9416@gmail.com</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/40 transition-colors">
                    <ArrowRight className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Availability</p>
                    <p className="text-white font-bold">Currently accepting Q2 2026 projects</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Side: Form */}
          <Reveal yOffset={30} delay={0.4} width="100%">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
