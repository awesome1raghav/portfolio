"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Cpu, BarChart3, Users } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import MagicBento from "@/components/ui/MagicBento";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function PrismPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageData = PlaceHolderImages.find((img) => img.id === "project-2");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".reveal-up", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
      }).from(
        ".reveal-image",
        {
          scale: 1.05,
          opacity: 0,
          duration: 1.5,
        },
        "-=0.8",
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const bentoItems = [
    {
      title: "Citizen Dashboard",
      description:
        "Empowering the public with live heatmaps and location-based pollution insights.",
      label: "Citizen",
      icon: <Users className="w-6 h-6" />,
    },
    {
      title: "Government Command Center",
      description:
        "Centralized monitoring for officials with region-wise breakdown and trend analysis.",
      label: "Government",
      icon: <BarChart3 className="w-6 h-6" />,
    },
    {
      title: "AI Recommendation Engine",
      description:
        "Explainable AI detecting violations and generating actionable response reports.",
      label: "AI Engine",
      icon: <Cpu className="w-6 h-6" />,
    },
  ];

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-background pt-40 pb-32 px-6 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-20 reveal-up">
          <MagneticButton strength={20}>
            <Link
              href="/#work"
              className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40 hover:text-primary transition-colors"
            >
              <ArrowLeft size={14} /> Back to Work
            </Link>
          </MagneticButton>
        </div>

        <header className="mb-24 space-y-8 reveal-up">
          <div className="flex justify-between items-end gap-10 border-b border-primary/10 pb-10">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">
                Environmental Intelligence
              </span>
              <h1 className="text-6xl md:text-9xl font-headline font-bold tracking-tighter text-foreground uppercase">
                PRISM
              </h1>
              <p className="text-xl md:text-2xl text-primary font-bold tracking-[0.2em] uppercase opacity-80 italic">
                "Pollution Real-Time Intelligent Surveillance Model"
              </p>
            </div>
            <div className="hidden md:block text-right pb-2">
              <p className="text-[10px] uppercase tracking-[0.5em] text-foreground/30 font-bold mb-2">
                Release
              </p>
              <p className="text-2xl font-headline font-bold text-foreground">
                2025
              </p>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-foreground/40 font-light leading-relaxed max-w-3xl">
            A unified decision-support platform that transforms fragmented
            environmental data into actionable insights for citizens and
            governments.
          </p>
        </header>

        <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden mb-32 border border-primary/10 reveal-image bg-primary/5 group">
          <Image
            src={
              imageData?.imageUrl ||
              "https://picsum.photos/seed/prism-dashboard/1920/820"
            }
            alt="PRISM Platform Dashboard"
            fill
            loading="lazy"
            decoding="async"
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
            data-ai-hint="environmental dashboard"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
        </div>

        <section className="mb-48 space-y-16">
          <div className="reveal-up">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold mb-4">
              Core Modules
            </h2>
            <h3 className="text-3xl md:text-5xl font-headline font-bold text-foreground">
              Integrated Ecosystem
            </h3>
          </div>

          <div className="reveal-up">
            <MagicBento items={bentoItems} />
          </div>
        </section>

        <section className="mb-48 space-y-16 reveal-up">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">
              The Process
            </h2>
            <h3 className="text-3xl md:text-5xl font-headline font-bold text-foreground">
              How it Works
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 pt-10">
            {[
              {
                step: "01",
                title: "Collect",
                desc: "Sensors and citizen reports stream real-time environmental data.",
              },
              {
                step: "02",
                title: "Analyze",
                desc: "AI models process inputs to detect anomalies and violations.",
              },
              {
                step: "03",
                title: "Alert",
                desc: "Immediate notifications appear on the government dashboard.",
              },
              {
                step: "04",
                title: "Advise",
                desc: "AI generates recommended actions for relevant departments.",
              },
              {
                step: "05",
                title: "Act",
                desc: "Officials review, approve, and deploy response teams.",
              },
              {
                step: "06",
                title: "Track",
                desc: "System monitors resolution status and escalation paths.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="space-y-4 p-8 border-l border-primary/10 hover:border-primary transition-colors duration-500"
              >
                <span className="text-4xl font-headline font-bold text-primary/20">
                  {s.step}
                </span>
                <h4 className="text-xl font-bold text-foreground uppercase tracking-wider">
                  {s.title}
                </h4>
                <p className="text-sm text-foreground/40 font-light leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-32 mb-48">
          <section className="space-y-12 reveal-up">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">
              Urban Challenges
            </h2>
            <div className="p-12 rounded-2xl bg-destructive/5 border border-destructive/10 space-y-10">
              <div className="space-y-6">
                <p className="text-lg text-foreground/50 font-light leading-relaxed">
                  Current environmental systems face:
                </p>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="text-destructive font-bold text-sm mt-1">
                      ❌
                    </span>
                    <div>
                      <p className="text-xl font-headline font-bold text-foreground uppercase tracking-tight">
                        Fragmented Data
                      </p>
                      <p className="text-sm text-foreground/40 font-light">
                        Air, water, and noise metrics exist in silos.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-destructive font-bold text-sm mt-1">
                      ❌
                    </span>
                    <div>
                      <p className="text-xl font-headline font-bold text-foreground uppercase tracking-tight">
                        Reactive Response
                      </p>
                      <p className="text-sm text-foreground/40 font-light">
                        Pollution is often addressed only after public outcry.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-12 reveal-up">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">
              The PRISM Impact
            </h2>
            <div className="p-12 rounded-2xl bg-primary/5 border border-primary/10 space-y-10">
              <div className="space-y-6">
                <p className="text-lg text-foreground/50 font-light leading-relaxed">
                  Our unified platform enables:
                </p>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="text-primary font-bold text-sm mt-1">
                      ✓
                    </span>
                    <div>
                      <p className="text-xl font-headline font-bold text-foreground uppercase tracking-tight">
                        Unified Monitoring
                      </p>
                      <p className="text-sm text-foreground/40 font-light">
                        Complete situational awareness across all metrics.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-primary font-bold text-sm mt-1">
                      ✓
                    </span>
                    <div>
                      <p className="text-xl font-headline font-bold text-foreground uppercase tracking-tight">
                        Data-Driven Governance
                      </p>
                      <p className="text-sm text-foreground/40 font-light">
                        AI-driven prioritization for faster intervention.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <section className="reveal-up bg-primary text-background p-16 md:p-24 rounded-3xl text-center space-y-10">
          <p className="text-3xl md:text-6xl font-headline font-bold tracking-tight leading-tight">
            "PRISM transforms environmental data into{" "}
            <br className="hidden md:block" />
            <span className="opacity-60 italic font-light">
              intelligent, actionable decisions — in real time.
            </span>
            "
          </p>
          <div className="pt-10">
            <MagneticButton strength={30}>
              <a
                href="https://prism1-six.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block group px-16 py-6 border border-background/20 bg-background/5 rounded-full font-bold text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-700 hover:bg-background/10"
              >
                <span className="relative z-10 text-background">
                  VIEW PROJECT
                </span>
              </a>
            </MagneticButton>
          </div>
        </section>

        <footer className="mt-48 pt-20 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-10 reveal-up">
          <p className="text-[10px] text-foreground/20 uppercase tracking-[0.4em] font-bold">
            © 2025 PRISM Protocol
          </p>
          <div className="flex gap-12">
            <MagneticButton strength={15}>
              <Link
                href="/projects/prism"
                className="flex items-center gap-2 text-[10px] text-foreground/40 hover:text-primary uppercase tracking-[0.4em] font-bold transition-colors"
              >
                Whitepaper <ArrowUpRight size={12} />
              </Link>
            </MagneticButton>
            <MagneticButton strength={15}>
              <Link
                href="/projects/prism-x"
                className="text-[10px] text-foreground/40 hover:text-primary uppercase tracking-[0.4em] font-bold transition-colors"
              >
                Next Project
              </Link>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </main>
  );
}
