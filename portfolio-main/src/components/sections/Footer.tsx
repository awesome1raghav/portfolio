"use client";

import MagneticButton from "@/components/ui/MagneticButton";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showCopyFeedback, setShowCopyFeedback] = useState(false);

  const footerRef = useRef<HTMLElement>(null);
  const glow1Ref = useRef<HTMLDivElement>(null);
  const glow2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Magical Parallax Glows
      if (glow1Ref.current) {
        gsap.to(glow1Ref.current, {
          y: 200,
          x: -100,
          scale: 1.2,
          ease: "none",
          scrollTrigger: { trigger: footerRef.current, start: "top bottom", end: "bottom top", scrub: 1 }
        });
      }
      if (glow2Ref.current) {
        gsap.to(glow2Ref.current, {
          y: -200,
          x: 100,
          scale: 1.3,
          ease: "none",
          scrollTrigger: { trigger: footerRef.current, start: "top bottom", end: "bottom top", scrub: 1.5 }
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("raghavendrasuddula@gmail.com");
    setShowCopyFeedback(true);
    setTimeout(() => setShowCopyFeedback(false), 2000);
  };

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/awesome1raghav" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sraghav012/" },
  ];

  const siteLinks = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Resume", href: "/resume" },
  ];

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full bg-background overflow-hidden py-32 md:py-48 z-10 border-t border-primary/10 footer"
    >
      {/* Cinematic Noise Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
        style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}
      ></div>
      
      {/* Ethereal Glows */}
      <div ref={glow1Ref} className="absolute top-0 -left-1/4 w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-primary/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen z-0"></div>
      <div ref={glow2Ref} className="absolute bottom-0 -right-1/4 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center justify-center min-h-[50vh]">
        
        {/* Main Content Area: Centered Typography */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">
          
          <ScrollReveal
            baseOpacity={0.15}
            enableBlur={true}
            baseRotation={2}
            blurStrength={6}
            containerClassName="footer-reveal w-full flex justify-center"
            textClassName="footer-reveal-text font-serif text-center font-light leading-[1.15]"
          >
            I don't just write code, I craft experiences. From pixel-perfect interfaces to high-performance architectures that drive real impact, I build digital products impossible to ignore. Let's create something unforgettable.
          </ScrollReveal>

          <div className="mt-8 md:mt-16 overflow-hidden">
            <MagneticButton strength={20}>
              <a
                href="mailto:raghavendrasuddula@gmail.com"
                onClick={handleCopyEmail}
                className="group relative text-sm md:text-base font-medium tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors duration-500 inline-block pb-2"
              >
                Don&apos;t be shy, contact me now
                <span className="absolute left-0 bottom-0 w-full h-[1px] bg-foreground/30 origin-left scale-x-100 transition-transform duration-500 group-hover:bg-primary group-hover:scale-x-0"></span>
                <span className="absolute left-0 bottom-0 w-full h-[1px] bg-primary origin-right scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></span>
              </a>
            </MagneticButton>
            <div className={`mt-6 text-xs tracking-[0.3em] uppercase text-primary transition-all duration-500 ${showCopyFeedback ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Copied to clipboard!
            </div>
          </div>
        </div>

        {/* Structured Bottom Section */}
        <div className="w-full max-w-7xl mx-auto mt-32 md:mt-48 grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-foreground/10 pt-12 md:pt-16">
          
          <div className="md:col-span-4 flex flex-col gap-6 items-center md:text-left md:items-start text-center">
            <div className="w-14 h-14 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-2xl footer-logo shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              N
            </div>
            <p className="text-[10px] tracking-[0.3em] uppercase opacity-40 footer-copy">
              © {currentYear} SUDDULA RAGHAVENDRA
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-6 text-center md:text-left">
            <p className="text-[10px] tracking-[0.4em] uppercase opacity-30 font-bold mb-2 footer-group-title">Connect</p>
            <div className="flex flex-col gap-4">
              {socialLinks.map((link) => (
                <div key={link.label}>
                  <MagneticButton strength={15}>
                    <Link href={link.href} className="text-xl md:text-2xl font-light opacity-70 hover:opacity-100 hover:text-primary transition-all flex items-center gap-2 footer-link" target="_blank" rel="noopener noreferrer">
                      {link.label} <span className="text-sm opacity-50">↗</span>
                    </Link>
                  </MagneticButton>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-6 text-center md:text-left">
            <p className="text-[10px] tracking-[0.4em] uppercase opacity-30 font-bold mb-2 footer-group-title">Menu</p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {siteLinks.map((link) => (
                <div key={link.label}>
                  <MagneticButton strength={15}>
                    <Link href={link.href} className="text-xl md:text-2xl font-light opacity-70 hover:opacity-100 hover:text-primary transition-all footer-link">
                      {link.label}
                    </Link>
                  </MagneticButton>
                </div>
              ))}
              <div>
                <MagneticButton strength={15}>
                  <Link href="#" className="text-xl md:text-2xl font-light opacity-70 hover:opacity-100 hover:text-primary transition-all footer-link">
                    Privacy
                  </Link>
                </MagneticButton>
              </div>
              <div>
                <MagneticButton strength={15}>
                  <Link href="#" className="text-xl md:text-2xl font-light opacity-70 hover:opacity-100 hover:text-primary transition-all footer-link">
                    Terms
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </footer>
  );
}


