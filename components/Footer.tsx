import React from "react";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <Link href="/" className="text-lg font-bold tracking-tight text-white flex items-center gap-2 mb-6">
              <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white text-[10px] font-black">PS</span>
              </div>
              PS-Tech
            </Link>
            <p className="text-foreground-muted text-sm leading-relaxed max-w-xs mb-6">
              Modern digital product engineering studio for startups and businesses.
            </p>
            <div className="space-y-2">
              <p className="text-[10px] text-foreground-dark uppercase tracking-widest font-bold">Email</p>
              <a href="mailto:pritpatel9416@gmail.com" className="text-white hover:text-accent transition-colors text-sm font-medium">
                pritpatel9416@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              {["Design", "Development", "SaaS Websites", "Mobile Apps"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-foreground-dark hover:text-white transition-colors text-xs">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-6">Studio</h4>
            <ul className="space-y-4">
              {["Work", "Process", "About", "Blog"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-foreground-dark hover:text-white transition-colors text-xs">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-6">Social</h4>
            <ul className="space-y-4">
              {[
                { name: "LinkedIn", href: "https://www.linkedin.com/in/pritpatel9416" },
                { name: "GitHub", href: "https://github.com/pritp06" },
                { name: "Email", href: "mailto:pritpatel9416@gmail.com" }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer" 
                    className="text-foreground-dark hover:text-white transition-colors text-xs"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5">
          <p className="text-foreground-dark text-[10px] uppercase tracking-widest">
            © {currentYear} PS-Tech Studio.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-foreground-dark hover:text-white transition-colors text-[10px] uppercase tracking-widest">Privacy</Link>
            <Link href="#" className="text-foreground-dark hover:text-white transition-colors text-[10px] uppercase tracking-widest">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
