
"use client"

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const timelineData = [
  { year: '2006', title: 'Birth', desc: 'Born in Hyderabad, India.' },
  { year: '2018', title: 'Primary Education', desc: 'Completed primary education and built foundational academic skills.' },
  { year: '2022', title: 'Academics', desc: 'Focused on academics with growing interest in logical thinking.' },
  { year: '2024', title: 'Higher Secondary', desc: 'Completed higher secondary education with a strong focus on mathematics.' },
  { year: '2024 - 2025', title: 'Gap Year', desc: 'Transition phase - preparing for the next step while exploring interests.' },
  { year: '2025', title: 'The Turning Point', desc: 'Started learning programming seriously during my gap year.' },
  { year: '2025 - 2026', title: 'Focused Learning', desc: 'Focused on React, GSAP, and building high-performance web interfaces.' },
  { year: '2026 - Present', title: 'Active Development', desc: 'Developing projects and refining skills in modern web engineering.' },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const fadeTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = progressPathRef.current;
      if (!path) return;
      
      const length = path.getTotalLength();
      
      gsap.set(path, { 
        strokeDasharray: length, 
        strokeDashoffset: length,
        opacity: 1
      });

      const anchors = gsap.utils.toArray<HTMLElement>('.anchor-dot-container');
      const items = gsap.utils.toArray<HTMLElement>('.timeline-item');
      
      // Position dots along the first 85% of the path so the rest fades out
      anchors.forEach((anchor, i) => {
        const progress = (i / (anchors.length - 1)) * 0.85;
        const point = path.getPointAtLength(progress * length);
        
        gsap.set(anchor, {
          left: `${point.x}%`,
          top: `${(point.y / 1300) * 100}%`,
          xPercent: -50,
          yPercent: -50
        });

        const item = items[i];
        const isEven = i % 2 === 0;

        if (item) {
          gsap.set(item, {
            top: `${(point.y / 1300) * 100}%`,
            left: isEven ? `${point.x + 12}%` : `${point.x - 12}%`,
            xPercent: isEven ? 0 : -100,
            yPercent: -50
          });
        }
        
        anchor.dataset.progress = progress.toString();
      });

      // Main scroll timeline
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 40%", 
          scrub: true,
          onUpdate: (self) => {
            const currentProgress = self.progress;
            anchors.forEach((anchor, i) => {
              const dotProgress = parseFloat(anchor.dataset.progress || "0");
              const dot = anchor.querySelector('.anchor-dot');
              const content = items[i];

              if (currentProgress >= dotProgress) {
                dot?.classList.add('active');
                content?.classList.add('active');
              } else {
                dot?.classList.remove('active');
                content?.classList.remove('active');
              }
            });

            // Fade in the final text when near the very end
            if (fadeTextRef.current) {
              if (currentProgress > 0.9) {
                fadeTextRef.current.style.opacity = "1";
                fadeTextRef.current.style.transform = "translateY(0)";
              } else {
                fadeTextRef.current.style.opacity = "0";
                fadeTextRef.current.style.transform = "translateY(20px)";
              }
            }
          }
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="timeline" className="pt-32 md:pt-48 pb-16 bg-background relative overflow-hidden">
      <div className="container mx-auto px-10 relative z-10">
        <div className="max-w-4xl mb-32 space-y-6">
          <span className="text-primary font-bold tracking-[0.5em] uppercase text-[10px] block">
            Chronicle
          </span>
          <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-[-0.04em] leading-tight text-foreground">
            The <span className="text-primary/30 italic font-light">Journey.</span>
          </h2>
        </div>

        <div ref={containerRef} className="relative max-w-6xl mx-auto h-[1400px] md:h-[1800px] mb-12">
          <div className="absolute inset-0 pointer-events-none z-10">
            <svg className="w-full h-full" viewBox="0 0 100 1300" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fadeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#739072" stopOpacity="1"/>
                  <stop offset="85%" stopColor="#739072" stopOpacity="1"/>
                  <stop offset="100%" stopColor="#739072" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="fadeGradientBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F6F52" stopOpacity="0.2"/>
                  <stop offset="85%" stopColor="#4F6F52" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#4F6F52" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path 
                d="M50,0 C85,150 15,300 50,450 C85,600 15,750 50,900 C85,1050 15,1200 50,1300"
                fill="none" stroke="url(#fadeGradientBg)" strokeWidth="1"
              />
              <path 
                ref={progressPathRef}
                d="M50,0 C85,150 15,300 50,450 C85,600 15,750 50,900 C85,1050 15,1200 50,1300"
                fill="none" stroke="url(#fadeGradient)" strokeWidth="2.5" strokeLinecap="round" opacity="0"
                style={{ filter: 'drop-shadow(0 0 10px rgba(115,144,114,0.4))' }}
              />
            </svg>
          </div>

          <div className="absolute inset-0 z-20">
            {timelineData.map((item, index) => (
              <div key={index}>
                <div className="anchor-dot-container absolute flex items-center justify-center">
                  <div className="anchor-dot" />
                </div>
                <div className="timeline-item absolute w-[40%] md:w-[35%] opacity-0 translate-y-8 transition-all duration-700">
                  <div className="space-y-4">
                    <span className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase">{item.year}</span>
                    <h3 className="text-2xl md:text-4xl font-headline font-bold text-foreground leading-none">{item.title}</h3>
                    <p className="text-foreground/40 font-light text-sm italic">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div 
            ref={fadeTextRef} 
            className="absolute left-1/2 bottom-0 -translate-x-1/2 text-center w-full transition-all duration-1000 opacity-0"
            style={{ transform: 'translateY(20px)' }}
          >
            <p className="text-foreground/40 font-light italic tracking-widest text-sm md:text-base">
              Many more to learn...
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .anchor-dot {
          width: 16px;
          height: 16px;
          background: #0B0F0D;
          border-radius: 50%;
          border: 2px solid #4F6F52;
          transition: all 0.4s ease;
          opacity: 0.5;
        }
        .anchor-dot.active {
          transform: scale(1.3);
          opacity: 1;
          border-color: #739072;
          background: #739072;
          box-shadow: 0 0 20px rgba(115,144,114,0.5);
        }
        .timeline-item.active {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
