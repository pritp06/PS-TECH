import React from "react";
import { Layout, Globe, Smartphone, Paintbrush, Zap } from "lucide-react";
import dynamic from "next/dynamic";
import { ServicesInteractive } from "./ServicesInteractive";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

const services = [
  {
    id: "lp-design",
    title: "Landing Page Design",
    description: "High-conversion designs tailored to your product and target audience.",
    icon: <Layout className="w-5 h-5 text-accent" />,
    details: {
      intro: "We create high-performance landing pages that balance premium aesthetics with conversion-focused strategy.",
      features: ["Conversion-focused layouts", "Modern UI systems", "Responsive design", "SaaS-focused visuals", "Branding consistency"],
      process: ["Market Research", "Wireframing", "Visual Design", "Prototype", "Feedback Loop"],
      tech: ["Figma", "Adobe Suite", "Spline (3D)", "Framer"],
      outcome: "A world-class first impression that converts visitors into loyal customers."
    }
  },
  {
    id: "lp-dev",
    title: "Landing Page Development",
    description: "Blazing fast, SEO-optimized landing pages built with modern frameworks.",
    icon: <Zap className="w-5 h-5 text-accent" />,
    details: {
      intro: "Our development process focuses on speed, accessibility, and pixel-perfect implementation of complex designs.",
      features: ["Next.js development", "React architecture", "Optimized performance", "SEO structure", "Clean code"],
      process: ["Tech Selection", "Component Architecture", "Interactive Build", "Performance Audit", "Deployment"],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      outcome: "A lightning-fast, production-ready landing page that ranks high and loads instantly."
    }
  },
  {
    id: "web-design",
    title: "Web Design",
    description: "Premium UI/UX design for complex web applications and platforms.",
    icon: <Paintbrush className="w-5 h-5 text-accent" />,
    details: {
      intro: "Design systems for complex platforms that require clarity, scalability, and high-end visual polish.",
      features: ["Complex UI/UX", "Design Systems", "User Flow Mapping", "Interaction Design", "Data Visualization"],
      process: ["User Research", "Architecture Study", "Visual Language", "System Build", "Documentation"],
      tech: ["Figma", "Storybook", "React", "After Effects"],
      outcome: "A cohesive design system that scales with your product and delights users."
    }
  },
  {
    id: "web-dev",
    title: "Web Development",
    description: "Scalable, production-ready web applications using Next.js and React.",
    icon: <Globe className="w-5 h-5 text-accent" />,
    details: {
      intro: "Building robust frontend architectures that power modern SaaS and enterprise platforms.",
      features: ["Scalable Frontend", "API Integration", "State Management", "Micro-interactions", "Performance Tuning"],
      process: ["System Design", "Backend Integration", "Frontend Build", "QA & Testing", "Launch"],
      tech: ["React", "Next.js", "TanStack Query", "Zustand"],
      outcome: "A highly performant web application that handles scale with ease."
    }
  },
  {
    id: "app-design",
    title: "App Design",
    description: "Intuitive and beautiful mobile app experiences for iOS and Android.",
    icon: <Smartphone className="w-5 h-5 text-accent" />,
    details: {
      intro: "Mobile-first experiences that leverage native patterns for seamless user interactions.",
      features: ["iOS & Android UI/UX", "Native Patterns", "Gestural Interaction", "Micro-animations", "User Experience Optimization"],
      process: ["Platform Audit", "User Journey", "Native Design", "Interactive Prototype", "Handover"],
      tech: ["Figma", "Principle", "Swift UI (Proto)", "Flutter (Proto)"],
      outcome: "A mobile experience that feels native, intuitive, and visually stunning."
    }
  },
  {
    id: "mobile-dev",
    title: "Mobile Development",
    description: "High-performance native and cross-platform mobile app development.",
    icon: <Smartphone className="w-5 h-5 text-accent" />,
    details: {
      intro: "Engineering mobile applications with a focus on fluid performance and robust architecture.",
      features: ["React Native", "Native Modules", "Offline Support", "Push Notifications", "App Store Optimization"],
      process: ["Arch Planning", "Core Features", "Native Integration", "Beta Testing", "App Store Launch"],
      tech: ["React Native", "Expo", "Firebase", "Node.js"],
      outcome: "A feature-rich mobile app that provides a consistent experience across all devices."
    }
  },
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Decorative Background Glow - Replaced blur with radial gradient for better performance */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full -translate-y-1/2 translate-x-1/2" 
        style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.05) 0%, transparent 70%)' }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <Reveal>
            <span className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Specializations</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-gradient">
              Engineering <span className="text-accent">excellence</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
              We build, launch, and scale your digital products with specialized engineering services that prioritize performance and aesthetics.
            </p>
          </Reveal>
        </div>

        <ServicesInteractive services={services} />
      </div>
    </section>
  );
};

export default Services;
