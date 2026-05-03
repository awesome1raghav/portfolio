"use client";

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface TechSpecsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TechSpecsModal({ isOpen, onClose }: TechSpecsModalProps) {
  const [render, setRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) setRender(true);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleTransitionEnd = () => {
    if (!isOpen) setRender(false);
  };

  if (!render) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onTransitionEnd={handleTransitionEnd}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div 
        className={`relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[rgba(10,15,13,0.85)] backdrop-blur-[20px] border border-[rgba(115,144,114,0.2)] p-8 md:p-12 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_0_40px_rgba(74,222,128,0.05)] ${
          isOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-10 scale-95 opacity-0"
        }`}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-primary/50 hover:text-primary transition-all duration-300 hover:rotate-90 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.6)] z-20"
        >
          <X size={24} />
        </button>

        <div className="mb-10 md:mb-12 relative z-10">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground flex items-center gap-6">
            Technical Breakdown
            <span className="h-[1px] flex-1 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent block" />
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 relative z-10">
          {/* Animated Tech Line (Inside grid so it aligns with content properly) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-primary/10 to-transparent hidden md:block -translate-x-1/2" />

          {/* Left Column */}
          <div className="space-y-10">
            {/* Stack */}
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-primary/70 font-bold mb-6 flex items-center gap-3">
                <div className="w-1.5 h-1.5 shrink-0 rounded-full bg-primary/50 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                Architecture Stack
              </h3>
              <ul className="space-y-4">
                {['React', 'GSAP', 'Lenis', 'Firebase'].map((tech) => (
                  <li key={tech} className="flex items-start gap-3 text-sm text-foreground/80 font-light hover:text-primary transition-colors duration-300 leading-relaxed">
                    <div className="w-1 h-1 shrink-0 rounded-full bg-primary shadow-[0_0_8px_rgba(74,222,128,0.8)] mt-2" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-primary/70 font-bold mb-6 flex items-center gap-3">
                <div className="w-1.5 h-1.5 shrink-0 rounded-full bg-primary/50 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                Core Features
              </h3>
              <ul className="space-y-4">
                {[
                  'Smooth scroll system (Lenis)',
                  'Scroll-triggered animations (GSAP)',
                  'Responsive layout system',
                  'Custom cursor interaction',
                  'Optimized asset loading'
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80 font-light group cursor-default leading-relaxed">
                    <div className="w-1 h-1 shrink-0 rounded-full bg-primary/40 group-hover:bg-primary transition-colors duration-300 mt-2" />
                    <span className="group-hover:text-foreground transition-colors duration-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-10">
            {/* Performance */}
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-primary/70 font-bold mb-6 flex items-center gap-3">
                <div className="w-1.5 h-1.5 shrink-0 rounded-full bg-primary/50 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                Performance Metrics
              </h3>
              <ul className="space-y-4">
                {[
                  'High FPS animations',
                  'Optimized rendering',
                  'Minimal layout shift',
                  'Lightweight bundle'
                ].map((perf) => (
                  <li key={perf} className="flex items-start gap-3 text-sm text-foreground/80 font-light group cursor-default leading-relaxed">
                    <div className="w-1 h-1 shrink-0 rounded-full bg-primary/40 group-hover:bg-primary transition-colors duration-300 mt-2" />
                    <span className="group-hover:text-foreground transition-colors duration-300">{perf}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Notes */}
            <div className="pt-8 relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-[rgba(115,144,114,0.3)] to-transparent" />
              <p className="text-sm italic text-foreground/50 font-light leading-relaxed mt-6 border-l border-primary/20 pl-4">
                "Built with focus on performance, motion, and visual precision."
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Cinematic Elements - High Performance Radial Gradients */}
        <div 
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full pointer-events-none" 
          style={{ background: "radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)" }}
        />
        <div 
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none" 
          style={{ background: "radial-gradient(circle, rgba(74,222,128,0.05) 0%, transparent 70%)" }}
        />
      </div>
    </div>
  );
}
