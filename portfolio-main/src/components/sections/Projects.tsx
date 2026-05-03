"use client"

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import MagneticButton from '@/components/ui/MagneticButton';
import { ArrowUpRight, Hammer } from 'lucide-react';
import TechSpecsModal from '@/components/ui/TechSpecsModal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: 'project-1',
    title: 'Interactive Portfolio',
    category: 'Creative Engineering',
    year: '2024',
    description: 'Designed and engineered a high-end personal brand experience using GSAP and Lenis for smooth scrolling.',
    href: '#'
  },
  {
    id: 'project-2',
    title: 'PRISM',
    category: 'Environmental Intelligence',
    year: '2025',
    description: 'Real-time monitoring and decision-support system that transforms pollution data into actionable insights.',
    href: '/projects/prism'
  },
  {
    id: 'project-3',
    title: 'PRISM-X',
    category: 'Security Architecture',
    year: '2026',
    description: 'A safety and control layer for agentic AI systems that ensures safe and accountable execution.',
    href: '/projects/prism-x'
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  const [constructionProject, setConstructionProject] = useState<string | null>(null);
  const [isTechSpecsOpen, setIsTechSpecsOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.project-row').forEach((row: any) => {
        const wrap = row.querySelector('.project-image-wrap');
        const content = row.querySelector('.project-content');

        gsap.from(wrap, {
          scrollTrigger: { trigger: row, start: 'top 95%' },
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.5,
          ease: 'power4.inOut',
        });

        gsap.from(content, {
          scrollTrigger: { trigger: row, start: 'top 90%' },
          y: 40,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleProjectClick = (e: React.MouseEvent, title: string) => {
    if (title === 'PRISM-X') {
      e.preventDefault();
      setConstructionProject(title);
      setTimeout(() => setConstructionProject(null), 2500);
    } else if (title === 'Interactive Portfolio') {
      e.preventDefault();
      setIsTechSpecsOpen(true);
    }
  };

  return (
    <section id="work" ref={containerRef} className="py-24 md:py-48 bg-background relative z-10">
      <div className="container mx-auto px-10">
        <div className="mb-32 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">Selected Artifacts</span>
          <h2 className="text-4xl md:text-8xl font-headline font-bold tracking-[-0.05em] leading-[0.95] text-foreground">
            Engineering <br /> <span className="text-primary/20 italic font-light">Solutions.</span>
          </h2>
        </div>

        <div className="space-y-48 md:space-y-64">
          {projects.map((project, index) => {
            const imageData = PlaceHolderImages.find(img => img.id === project.id);
            const isEven = index % 2 === 0;
            const isUnderConstruction = constructionProject === project.title;

            return (
              <div
                key={project.id}
                className={`project-row flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 lg:gap-24 items-center`}
              >
                <div className="project-image-wrap relative w-full lg:w-3/5 aspect-[16/10] overflow-hidden bg-primary/5 rounded-xl border border-primary/10 group">
                  <Image
                    src={imageData?.imageUrl || 'https://picsum.photos/seed/raghav-proj/1200/800'}
                    alt={project.title}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-out"
                    data-ai-hint="tech project"
                  />
                </div>

                <div className="project-content w-full lg:w-2/5 space-y-8">
                  <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.4em] text-foreground/30 font-bold">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-3xl md:text-6xl font-headline font-bold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-base md:text-lg text-foreground/50 font-light leading-relaxed">
                    {project.description}
                  </p>
                  <div className="pt-6">
                    <MagneticButton strength={20}>
                      <Link
                        href={project.href}
                        onClick={(e) => handleProjectClick(e, project.title)}
                        className="group relative flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] font-bold text-primary transition-all duration-500 hover:text-primary hover:drop-shadow-[0_0_12px_rgba(74,222,128,0.6)]"
                      >
                        {isUnderConstruction ? (
                          <span className="text-yellow-500 flex items-center gap-2">
                            PROJECT UNDER CONSTRUCTION <Hammer size={12} className="animate-bounce" />
                          </span>
                        ) : (
                          <>
                            {project.href !== '#' ? 'View Technical Specs' : 'Technical Specs'}
                            <ArrowUpRight size={12} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
                          </>
                        )}
                      </Link>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TechSpecsModal isOpen={isTechSpecsOpen} onClose={() => setIsTechSpecsOpen(false)} />
    </section>
  );
}
