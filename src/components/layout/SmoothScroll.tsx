
"use client"

import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Expose globally for manual triggers if needed
    (window as any).lenis = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    const { ScrollTrigger } = require('gsap/ScrollTrigger');
    lenis.on('scroll', ScrollTrigger.update);

    // Global anchor interception for smooth scrolling
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.href && anchor.href.includes('#')) {
        const url = new URL(anchor.href);
        const currentUrl = new URL(window.location.href);
        
        // Only intercept if the link is to the same page
        if (url.pathname === currentUrl.pathname) {
          const hash = url.hash;
          if (hash === '#top') {
            e.preventDefault();
            lenis.scrollTo(0, { duration: 1.5 });
          } else if (document.querySelector(hash)) {
            e.preventDefault();
            lenis.scrollTo(hash, { duration: 1.5 });
          }
        }
      }
    };

    document.addEventListener('click', handleHashClick);

    return () => {
      document.removeEventListener('click', handleHashClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
