import React from "react";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Stats from "@/components/sections/Stats";
import WhyUs from "@/components/sections/WhyUs";
import Contact from "@/components/sections/Contact";
import CTA from "@/components/sections/CTA";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main className="min-h-screen">
      <SmoothScroll />
      <Hero />
      <Stats />
      <Services />
      <Projects />
      <Process />
      <WhyUs />
      <Contact />
      <CTA />
    </main>
  );
}
