"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/ui/MagneticButton";
import Particles from "@/components/ui/Particles";
import GhostCursor from "@/components/ui/GhostCursor";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const mouseLightRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation - Content Layer
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: 0.5,
      });

      tl.from(".hero-line span", {
        y: 150,
        opacity: 0,
        rotateX: -45,
        duration: 2.5,
        stagger: 0.2,
      })
        .from(
          subtextRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 2,
          },
          "-=1.8",
        )
        .from(
          ctaRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 2,
          },
          "-=1.8",
        );

      // Scroll Animation - Background Layer: Parallax + Fade instead of expensive blur
      if (backgroundLayerRef.current && sectionRef.current) {
        gsap.to(backgroundLayerRef.current, {
          opacity: 0.3,
          scale: 1.05,
          y: 40,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
            markers: false,
          },
        });
      }

      // Content Layer Scroll Animation - Keep fully visible with subtle parallax
      if (contentLayerRef.current && sectionRef.current) {
        gsap.to(contentLayerRef.current, {
          y: 15,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
            markers: false,
          },
        });
      }

      // Interactive Mouse Light - Hardware Accelerated
      const onMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;

        gsap.to(mouseLightRef.current, {
          x: clientX,
          y: clientY,
          duration: 1.5,
          ease: "power3.out",
          force3D: true, // Force GPU acceleration
        });
      };

      window.addEventListener("mousemove", onMouseMove);
      return () => window.removeEventListener("mousemove", onMouseMove);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center text-center px-0 py-24 md:py-28 lg:py-32 overflow-visible bg-background will-change-transform"
    >
      {/* Ghost Cursor Integration - Outside background layer for proper event handling */}
      <GhostCursor
        color="#739072"
        brightness={0.65}
        bloomStrength={0.12}
        bloomRadius={0.6}
        trailLength={35}
        inertia={0.35}
        mixBlendMode="screen"
        zIndex={5}
        className={undefined}
        style={undefined}
        targetPixels={undefined}
        fadeDelayMs={undefined}
        fadeDurationMs={undefined}
      />

      {/* BACKGROUND LAYER - Scroll Animations Applied Here */}
      <div
        ref={backgroundLayerRef}
        data-scroll-layer="background"
        className="absolute inset-0 z-0 pointer-events-none will-change-transform"
      >
        {/* Background Visual Elements */}
        <Particles />
        <div className="aurora">
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Cinematic Spotlight - High Performance Radial Gradient */}
        <div
          ref={mouseLightRef}
          className="fixed top-0 left-0 w-[60vw] h-[60vw] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(115,144,114,0.15) 0%, transparent 70%)"
          }}
        />

        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_hsl(var(--background))_100%)] opacity-90" />

        {/* Smooth Bottom Fade - Blends hero into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none z-20" />
      </div>

      {/* CONTENT LAYER - Maintains Readability & Interactivity */}
      <div
        ref={contentLayerRef}
        data-scroll-layer="content"
        className="relative z-10 w-full will-change-auto pointer-events-auto"
        style={{
          opacity: 1,
        }}
      >
        <div ref={titleContainerRef} className="hero-content">
          <h1 className="hero-title flex flex-col items-center select-none">
            <span className="hero-line block overflow-hidden pb-2 reveal-mask">
              <span className="hero-name font-light hero-text-gradient inline-block uppercase">
                SUDDULA RAGHAVENDRA
              </span>
            </span>
            <span className="hero-line block overflow-hidden reveal-mask">
              <span className="hero-headline font-bold text-gradient inline-block uppercase">
                CREATIVE ENGINEER
              </span>
            </span>
            <span className="hero-line block overflow-hidden reveal-mask">
              <span className="hero-subheading font-medium hero-text-gradient inline-block uppercase">
                BUILDING HIGH-FIDELITY INTERFACES
              </span>
            </span>
          </h1>

          <p
            ref={subtextRef}
            className="hero-paragraph text-foreground/60 font-light"
          >
            Computer Science student crafting high-performance digital systems
            where motion, interaction, and logic unite as one intentional
            experience.
          </p>

          <div
            ref={ctaRef}
            className="hero-button flex justify-center items-center gap-12 pointer-events-auto"
          >
            <MagneticButton strength={40}>
              <a 
                href="#about"
                className="group relative px-16 py-6 border border-primary/20 bg-primary/5 rounded-full font-bold text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-700 hover:border-primary/50 hover:bg-primary/10 cursor-pointer flex items-center justify-center"
              >
                <span className="relative z-10 text-foreground">
                  EXPLORE MY WORK
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
