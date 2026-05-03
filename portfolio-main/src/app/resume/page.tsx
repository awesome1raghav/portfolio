"use client"

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import MagneticButton from '@/components/ui/MagneticButton';
import Link from 'next/link';
import { ArrowLeft, Download, Mail, Github, Linkedin } from 'lucide-react';

export default function ResumePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".resume-line", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const skills = [
    "Web Development (HTML, CSS, JavaScript)",
    "React (Component-based Architecture)",
    "UI/UX Design Principles",
    "GSAP (Animation & Motion Systems)",
    "Tailwind CSS (Modern Styling Systems)",
    "Python (Logic & Application)",
    "Java (Foundational Programming)"
  ];

  return (
    <main ref={containerRef} className="min-h-screen bg-background pt-40 pb-20 px-6 overflow-hidden">
      <div className="container mx-auto max-w-4xl">
        <div className="flex justify-between items-center mb-20 resume-line">
          <MagneticButton strength={20}>
            <Link href="/" className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40 hover:text-primary transition-colors">
              <ArrowLeft size={14} /> Back to Work
            </Link>
          </MagneticButton>
          <MagneticButton strength={20}>
            <button className="flex items-center gap-3 px-8 py-3 bg-foreground text-background rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary transition-all">
              <Download size={14} /> Download PDF
            </button>
          </MagneticButton>
        </div>

        <header className="mb-24 space-y-8 resume-line">
          <h1 className="text-6xl md:text-9xl font-headline font-bold tracking-tighter text-foreground">
            SUDDULA <br /> <span className="text-primary">RAGHAVENDRA.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/40 font-light leading-relaxed max-w-2xl">
            Computer Science engineer focused on building modern, high-performance digital experiences. Specializing in creative web architecture and performance-driven UI.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-20 mb-32 resume-line">
          <div className="md:col-span-1 space-y-12">
            <div className="space-y-6">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Expertise</h2>
              <ul className="space-y-4">
                {skills.map(skill => (
                  <li key={skill} className="text-sm text-foreground/60 font-light tracking-wide">{skill}</li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Interests</h2>
              <ul className="space-y-4">
                {["Artificial Intelligence", "Creative Development", "Motion Design", "High-performance UI"].map(interest => (
                  <li key={interest} className="text-sm text-foreground/40 font-light tracking-wide">{interest}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-2 space-y-16">
            <div className="space-y-8">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Profile</h2>
              <p className="text-foreground/50 font-light leading-relaxed text-lg">
                I build scalable, visually refined web applications with a strong emphasis on user experience and clean architecture. Actively leveraging modern stacks to create immersive digital products.
              </p>
            </div>

            <div className="space-y-8">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Key Project</h2>
              <div className="space-y-4">
                <h3 className="text-2xl font-headline font-bold text-foreground">Interactive Portfolio Website</h3>
                <p className="text-foreground/50 font-light leading-relaxed">
                  Engineered a premium digital experience inspired by modern creative studios. Implemented smooth scrolling and rhythmic motion using GSAP and Lenis, focusing on high-fidelity typography and layout.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Education</h2>
              <div className="space-y-4">
                <h3 className="text-2xl font-headline font-bold text-foreground">B.Tech in Computer Science Engineering</h3>
                <p className="text-foreground/50 font-light leading-relaxed">
                  Focusing on core engineering principles, algorithm design, and building the next generation of performance-aware software.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="pt-20 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-10 resume-line">
          <div className="flex gap-12">
            <MagneticButton strength={15}>
              <a href="mailto:hello@raghavendra.me" className="flex items-center gap-2 text-[10px] text-foreground/40 hover:text-primary uppercase tracking-[0.4em] font-bold transition-colors">
                <Mail size={12} /> Email
              </a>
            </MagneticButton>
            <MagneticButton strength={15}>
              <a href="#" className="flex items-center gap-2 text-[10px] text-foreground/40 hover:text-primary uppercase tracking-[0.4em] font-bold transition-colors">
                <Linkedin size={12} /> LinkedIn
              </a>
            </MagneticButton>
            <MagneticButton strength={15}>
              <a href="#" className="flex items-center gap-2 text-[10px] text-foreground/40 hover:text-primary uppercase tracking-[0.4em] font-bold transition-colors">
                <Github size={12} /> GitHub
              </a>
            </MagneticButton>
          </div>
          <p className="text-[10px] text-foreground/20 uppercase tracking-[0.4em] font-bold">Hyderabad, India</p>
        </footer>
      </div>
    </main>
  );
}