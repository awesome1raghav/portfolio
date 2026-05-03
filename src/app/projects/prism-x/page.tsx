"use client"

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, ShieldCheck, Cpu, Search, Zap, Activity, Lock } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';
import MagicBento from '@/components/ui/MagicBento';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function PrismXPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageData = PlaceHolderImages.find(img => img.id === 'project-3');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".reveal-up", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
      })
      .from(".reveal-image", {
        scale: 1.05,
        opacity: 0,
        duration: 1.5,
      }, "-=0.8");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const bentoItems = [
    { 
      title: "Layer 1 — Prompt Intelligence", 
      description: "Refines raw user input into structured steps. Detects harmful intent and generates accuracy scores.",
      label: "Layer 1",
      icon: <Search className="w-6 h-6" />
    },
    { 
      title: "Layer 2 — Controlled Execution", 
      description: "Identifies sensitive actions like payments or logins. Enforces Human-in-the-Loop interaction.",
      label: "Layer 2",
      icon: <Search className="w-6 h-6" />
    },
    { 
      title: "Layer 3 — Risk Prevention", 
      description: "Blocks irreversible or high-risk actions in legal or financial domains. Suggests safe alternatives.",
      label: "Layer 3",
      icon: <ShieldCheck className="w-6 h-6" />
    }
  ];

  return (
    <main ref={containerRef} className="min-h-screen bg-background pt-40 pb-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-20 reveal-up">
          <MagneticButton strength={20}>
            <Link href="/#work" className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40 hover:text-primary transition-colors">
              <ArrowLeft size={14} /> Back to Work
            </Link>
          </MagneticButton>
        </div>

        <header className="mb-24 space-y-8 reveal-up">
          <div className="flex justify-between items-end gap-10 border-b border-primary/10 pb-10">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Security Architecture</span>
              <h1 className="text-6xl md:text-9xl font-headline font-bold tracking-tighter text-foreground uppercase">
                PRISM-X
              </h1>
              <p className="text-xl md:text-2xl text-primary font-bold tracking-[0.2em] uppercase opacity-80 italic">
                "Safety and control layer for agentic AI systems"
              </p>
            </div>
            <div className="hidden md:block text-right pb-2">
              <p className="text-[10px] uppercase tracking-[0.5em] text-foreground/30 font-bold mb-2">Release</p>
              <p className="text-2xl font-headline font-bold text-foreground">2025</p>
            </div>
          </div>
          
          <p className="text-xl md:text-2xl text-foreground/40 font-light leading-relaxed max-w-3xl">
            PRISM-X sits between users and AI agents, analyzing every task before execution. 
            It refines intent, evaluates risk, and ensures AI actions remain safe, controlled, and accountable.
          </p>
        </header>

        <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden mb-32 border border-primary/10 reveal-image">
          <Image
            src={imageData?.imageUrl || 'https://picsum.photos/seed/ai-sec-detailed/1920/820'}
            alt="PRISM-X Interface"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            data-ai-hint="AI security interface"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <section className="mb-48 space-y-16">
          <div className="reveal-up">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold mb-4">Core System</h2>
            <h3 className="text-3xl md:text-5xl font-headline font-bold text-foreground">3-Layer Architecture</h3>
          </div>

          <div className="reveal-up">
            <MagicBento items={bentoItems} />
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-32 mb-48">
          <section className="space-y-12 reveal-up">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[
                { icon: <Zap size={18} />, label: "Prompt Enhancer", desc: "Converts vague input into structured instructions" },
                { icon: <Activity size={18} />, label: "Risk Awareness", desc: "Detects unsafe or sensitive operations" },
                { icon: <Lock size={18} />, label: "Security Guidance", desc: "Prevents misuse of personal data" },
                { icon: <Cpu size={18} />, label: "Agent Integration", desc: "Works with GPT, Claude, Gemini" },
              ].map((feature, i) => (
                <div key={i} className="space-y-3">
                  <div className="text-primary">{feature.icon}</div>
                  <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-foreground">{feature.label}</p>
                  <p className="text-sm text-foreground/40 font-light leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-12 reveal-up">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Problem Statement</h2>
            <div className="p-12 rounded-2xl bg-primary/5 border border-primary/10 space-y-10">
              <div className="space-y-6">
                <p className="text-lg text-foreground/50 font-light leading-relaxed">
                  Current AI systems are either:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-4">
                    <span className="text-primary font-bold text-sm">❌</span>
                    <p className="text-xl font-headline font-bold text-foreground">Too autonomous → <span className="text-primary/60 italic font-light">risky</span></p>
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="text-primary font-bold text-sm">❌</span>
                    <p className="text-xl font-headline font-bold text-foreground">Too manual → <span className="text-primary/60 italic font-light">inefficient</span></p>
                  </li>
                </ul>
              </div>
              <p className="text-xl text-foreground/50 font-light leading-relaxed border-t border-primary/10 pt-10">
                PRISM-X bridges this gap by combining <span className="text-foreground font-medium italic">automation with control</span> and transparency.
              </p>
            </div>
          </section>
        </div>

        <section className="reveal-up bg-primary text-background p-16 md:p-24 rounded-3xl text-center space-y-10">
          <p className="text-3xl md:text-6xl font-headline font-bold tracking-tight leading-tight">
            "PRISM-X ensures AI doesn’t just act smart — <br className="hidden md:block" /> 
            <span className="opacity-60 italic font-light">it acts safe, controlled, and accountable.</span>"
          </p>
          <div className="pt-10">
            <MagneticButton strength={30}>
              <a 
                href="https://prism1-six.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block group px-16 py-6 border border-background/20 bg-background/5 rounded-full font-bold text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-700 hover:bg-background/10"
              >
                <span className="relative z-10 text-background">VIEW PROJECT</span>
              </a>
            </MagneticButton>
          </div>
        </section>

        <footer className="mt-48 pt-20 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-10 reveal-up">
          <p className="text-[10px] text-foreground/20 uppercase tracking-[0.4em] font-bold">© 2025 PRISM-X Protocol</p>
          <div className="flex gap-12">
            <MagneticButton strength={15}>
              <Link href="/projects/prism-x" className="flex items-center gap-2 text-[10px] text-foreground/40 hover:text-primary uppercase tracking-[0.4em] font-bold transition-colors">
                Documentation <ArrowUpRight size={12} />
              </Link>
            </MagneticButton>
            <MagneticButton strength={15}>
              <Link href="/#work" className="text-[10px] text-foreground/40 hover:text-primary uppercase tracking-[0.4em] font-bold transition-colors">
                Next Project
              </Link>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </main>
  );
}