import React from "react";
import { ExternalLink } from "lucide-react";
import dynamic from "next/dynamic";
import { ProjectsInteractive } from "./ProjectsInteractive";

const Reveal = dynamic(() => import("../Reveal"), { ssr: false });

const projects = [
  {
    id: "nova-saas",
    title: "Nova SaaS",
    category: "AI Platform",
    description: "Premium AI dashboard with real-time analytics and predictive modeling.",
    image: "/projects/nova.png",
    color: "from-blue-500/20 to-cyan-500/20",
    details: {
      intro: "Transforming complex data into actionable intelligence through a high-performance AI analytics ecosystem.",
      problem: "Legacy analytics tools were too slow and lacked the predictive capabilities needed for high-velocity SaaS businesses, causing delays in critical decision-making.",
      solution: "We engineered a custom dashboard with real-time stream processing and AI-driven anomaly detection. The interface was optimized for performance and clarity.",
      tech: ["Next.js", "Python (FastAPI)", "TensorFlow", "D3.js", "AWS"],
      features: ["Predictive Revenue Modeling", "Real-time User Stream", "Custom AI Report Builder", "Anomaly Detection Alerts"],
      results: "Increased decision speed by 40% and improved data accuracy across the organization by 25%."
    }
  },
  {
    id: "lume-app",
    title: "Lume App",
    category: "Mobile Design",
    description: "High-end wellness and productivity mobile application with dark UI.",
    image: "/projects/lume.png",
    color: "from-purple-500/20 to-pink-500/20",
    details: {
      intro: "A high-end mobile experience focused on digital wellness and deep work optimization.",
      problem: "Productivity apps often increase digital fatigue rather than solving it, leading to increased user burnout and app abandonment.",
      solution: "Lume uses a calm-tech approach, with a sophisticated dark UI that reduces cognitive load and promotes focused productivity sessions.",
      tech: ["React Native", "Firebase", "Node.js", "HealthKit Integration"],
      features: ["Biometric Focus Tracking", "Ambient Audio Engine", "Calm Wellness Dashboard", "Cross-Device Session Sync"],
      results: "Achieved 4.9 stars on the App Store with a 70% monthly active user retention rate."
    }
  },
  {
    id: "apex-analytics",
    title: "Apex Analytics",
    category: "Data Platform",
    description: "Sophisticated data visualization and monitoring for scale.",
    image: "/projects/apex.png",
    color: "from-orange-500/20 to-red-500/20",
    details: {
      intro: "Enterprise-grade data monitoring and visualization for hyper-scale infrastructures.",
      problem: "Enterprise teams struggled with observability across fragmented data silos, leading to slow response times during system failures.",
      solution: "A unified monitoring platform that aggregates multi-cloud data into a single, high-fidelity command center with sub-second latency.",
      tech: ["Go", "React", "Grafana Engine", "Kubernetes", "Redis"],
      features: ["Multi-Cloud Aggregation", "Sub-second Latency Monitoring", "Interactive Heatmaps", "Automated Scalability Alerts"],
      results: "Reduced mean time to recovery (MTTR) by 65% across the client's global infrastructure."
    }
  },
  {
    id: "nexus-core",
    title: "Nexus Core",
    category: "Landing Page",
    description: "Modern landing page for a next-generation data engineering platform.",
    image: "/projects/nexus.png",
    color: "from-emerald-500/20 to-teal-500/20",
    details: {
      intro: "Establishing a dominant brand presence for a next-generation data engineering startup.",
      problem: "Technical products often struggle to communicate their value proposition effectively to non-technical stakeholders and investors.",
      solution: "A cinematic landing page that uses high-end motion design and interactive storytelling to explain complex data engineering concepts simply.",
      tech: ["Next.js", "Framer Motion", "GSAP", "Tailwind CSS"],
      features: ["Interactive 3D Visuals", "Dynamic Scroll Storytelling", "High-Conversion Lead Gen", "Performance Optimized Motion"],
      results: "Secured $5M in seed funding following the site launch with a 15% conversion rate on demo requests."
    }
  },
];

const Projects = () => {
  return (
    <section id="work" className="py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <Reveal yOffset={10}>
              <span className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Case Studies</span>
            </Reveal>
            <Reveal yOffset={20} delay={0.1}>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-gradient">Crafted with precision.</h2>
            </Reveal>
            <Reveal yOffset={20} delay={0.2}>
              <p className="text-white/50 text-lg leading-relaxed">
                We believe in the power of detail. Our work combines technical excellence with premium aesthetics to create products that stand out.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <button 
              className="text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-3 group py-2 border-b border-white/10 hover:border-accent hover:-translate-y-1 transition-all"
            >
              All Projects
              <ExternalLink className="w-3.5 h-3.5 group-hover:text-accent transition-colors" />
            </button>
          </Reveal>
        </div>

        <ProjectsInteractive projects={projects} />
      </div>
    </section>
  );
};

export default Projects;
