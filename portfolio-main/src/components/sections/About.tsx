"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { label: "React", category: "Frontend Architecture" },
  { label: "GSAP", category: "Motion Design" },
  { label: "Performance", category: "Optimization" },
  { label: "UX Design", category: "User Experience" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeChipIdx, setActiveChipIdx] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        scrollTrigger: {
          trigger: textContainerRef.current,
          start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(imageContainerRef.current, {
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: "top 90%",
        },
        y: 80,
        opacity: 0,
        duration: 1.8,
        ease: "power2.out",
      });

      gsap.to(".about-image-inner", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
        y: -40,
      });

      gsap.utils
        .toArray(".capability-chip")
        .forEach((chip: any, idx: number) => {
          gsap.from(chip, {
            scrollTrigger: {
              trigger: chip,
              start: "top 95%",
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.8,
            delay: idx * 0.1,
            ease: "back.out",
          });
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle mouse move for cursor-based glow
  const handleMouseMove = (
    idx: number,
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    const chip = chipRefs.current[idx];
    if (!chip) return;

    const rect = chip.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });
    setActiveChipIdx(idx);

    // Apply tilt effect
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    gsap.to(chip, {
      rotateX,
      rotateY,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (idx: number) => {
    const chip = chipRefs.current[idx];
    if (!chip) return;

    gsap.to(chip, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power2.out",
    });

    setActiveChipIdx(null);
  };

  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-visual");

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-48 bg-background relative overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-transparent opacity-40" />

      <div className="container mx-auto px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start relative z-10">
        {/* Text Content */}
        <div ref={textContainerRef} className="space-y-10 lg:space-y-12 relative z-10 lg:pt-8">
          {/* Section Label */}
          <span className="about-reveal block text-primary font-bold tracking-[0.6em] uppercase text-[10px] letter-spacing-wider">
            About
          </span>

          {/* Headline */}
          <h2 className="about-reveal text-4xl md:text-5xl lg:text-[48px] xl:text-[54px] font-headline font-bold leading-[1.1] tracking-[-0.04em] text-foreground max-w-[550px]">
            Crafting <br className="hidden md:block" />
            <span className="text-primary">performance-driven</span> <br className="hidden md:block" />
            experiences.
          </h2>

          {/* Description */}
          <div className="about-reveal max-w-[550px]">
            <p className="text-base md:text-lg text-foreground/60 leading-relaxed font-light">
              I'm Suddula Raghavendra, a Computer Science student specializing
              in high-performance web applications. I combine technical
              precision with intentional design to create seamless digital
              experiences.
            </p>
          </div>

          {/* Capabilities Grid */}
          <div className="about-reveal pt-4">
            <p className="text-[9px] text-primary uppercase tracking-[0.5em] font-bold mb-6 opacity-70">
              Core Capabilities
            </p>
            <div
              className="grid grid-cols-2 gap-4"
              style={{ perspective: "1000px" }}
            >
              {capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  ref={(el) => {
                    chipRefs.current[idx] = el;
                  }}
                  onMouseMove={(e) => handleMouseMove(idx, e)}
                  onMouseLeave={() => handleMouseLeave(idx)}
                  className="capability-chip group relative p-4 rounded-lg border border-primary/20 bg-primary/[0.02] cursor-pointer overflow-hidden transition-all duration-500"
                  style={{
                    boxShadow:
                      activeChipIdx === idx
                        ? `0 20px 40px rgba(74, 222, 128, 0.2), inset 0 0 40px rgba(74, 222, 128, 0.1)`
                        : "0 4px 15px rgba(0, 0, 0, 0.1)",
                    transform: "translateZ(0)",
                  }}
                >
                  {/* Radial Glow - Cursor-based */}
                  {activeChipIdx === idx && (
                    <div
                      className="absolute pointer-events-none rounded-full"
                      style={{
                        width: "120px",
                        height: "120px",
                        background: "radial-gradient(circle, rgba(74, 222, 128, 0.25) 0%, transparent 70%)",
                        left: `${mousePos.x - 60}px`,
                        top: `${mousePos.y - 60}px`,
                        transition: "all 0.1s ease-out",
                      }}
                    />
                  )}

                  {/* Animated Border Glow */}
                  <div
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse at ${mousePos.x}px ${mousePos.y}px, rgba(74, 222, 128, 0.3) 0%, transparent 60%)`,
                    }}
                  />

                  {/* Hover Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Border */}
                  <div
                    className="absolute inset-0 rounded-lg border border-primary/20 group-hover:border-primary/40 transition-all duration-500 pointer-events-none"
                    style={{
                      boxShadow:
                        activeChipIdx === idx
                          ? "inset 0 0 20px rgba(74, 222, 128, 0.2)"
                          : "none",
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3 overflow-hidden">
                      {/* Label */}
                      <p className="text-sm md:text-base font-bold text-foreground group-hover:text-primary transition-all duration-300 transform group-hover:translate-x-1">
                        {cap.label}
                      </p>
                    </div>

                    {/* Category with Reveal Animation */}
                    <p
                      className="text-[11px] text-foreground/40 group-hover:text-foreground/70 transition-all duration-300 uppercase tracking-[0.3em] font-bold"
                      style={{
                        opacity: activeChipIdx === idx ? 1 : 0.6,
                        transform:
                          activeChipIdx === idx
                            ? "translateY(0)"
                            : "translateY(2px)",
                      }}
                    >
                      {cap.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div
          ref={imageContainerRef}
          className="relative aspect-square lg:aspect-[4/5] lg:max-h-[700px] w-full max-w-[600px] mx-auto lg:ml-auto rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/15 group"
        >
          {/* Image Container */}
          <div className="about-image-inner absolute inset-0">
            <Image
              src="/about-portrait.png"
              alt="Suddula Raghavendra"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out grayscale group-hover:grayscale-0"
              data-ai-hint="developer portrait"
            />
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent group-hover:from-background/20 transition-all duration-1000" />

          {/* Light Effect Border */}
          <div className="absolute inset-0 rounded-xl border border-gradient-to-r from-primary/30 via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        </div>
      </div>
    </section>
  );
}
