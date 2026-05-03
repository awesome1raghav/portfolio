"use client"

import { Layers, Monitor, Zap, Cpu, Code } from 'lucide-react';
import { cn } from '@/lib/utils';
import BorderGlow from '@/components/ui/BorderGlow';

const services = [
  {
    icon: <Code className="w-6 h-6" />,
    title: 'Web Development',
    desc: 'Engineering high-performance web systems using modern JavaScript architecture.',
  },
  {
    icon: <Monitor className="w-6 h-6" />,
    title: 'React Architecture',
    desc: 'Building scalable, component-based applications with clean state management.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Motion Design',
    desc: 'Implementing cinematic animations using GSAP for premium digital experiences.',
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: 'UI/UX Design',
    desc: 'Creating intuitive, accessible, and visually refined user interfaces.',
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: 'Logic Systems',
    desc: 'Algorithmic thinking in Python and Java to solve complex architectural problems.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 md:py-64 bg-background relative overflow-hidden">
      <div className="container mx-auto px-10 relative z-10">
        <div className="max-w-4xl mb-24 space-y-6">
          <span className="text-primary font-bold tracking-[0.5em] uppercase text-[10px] block">
            Capabilities
          </span>
          <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-[-0.04em] leading-tight text-foreground">
            Architecting <br /> <span className="text-primary/20 italic font-light">Solutions.</span>
          </h2>
          <p className="text-foreground/40 font-light text-lg md:text-xl leading-relaxed max-w-2xl">
            A specialized suite of skills focused on high-fidelity engineering and intentional design logic.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 h-[600px] md:h-[500px] w-full group/grid">
          {services.map((service, index) => (
            <BorderGlow 
              key={index}
              glowColor="120 10 55"
              backgroundColor="rgba(58, 77, 57, 0.1)"
              borderRadius={12}
              glowRadius={25}
              glowIntensity={0.5}
              coneSpread={18}
              colors={['#739072', '#4F6F52', '#3A4D39']}
              className={cn(
                "relative flex-1 flex flex-col cursor-none",
                "transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]",
                "hover:flex-[3]",
                "group/card"
              )}
            >
              {/* Collapsed label */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover/card:opacity-0 transition-opacity duration-300">
                <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-primary/40 whitespace-nowrap -rotate-90">
                  {service.title}
                </span>
              </div>

              {/* Expanded content */}
              <div className="p-10 flex flex-col h-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 delay-100">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-8">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-headline font-bold mb-4 text-foreground">
                  {service.title}
                </h3>
                <p className="text-foreground/50 font-light text-sm leading-relaxed max-w-[250px]">
                  {service.desc}
                </p>
                <div className="mt-auto">
                  <div className="w-8 h-[1px] bg-primary/20" />
                </div>
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  );
}
