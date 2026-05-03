"use client"

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    gsap.set([cursor, follower], { 
      opacity: 1, 
      visibility: 'visible',
      display: 'block',
      xPercent: -50,
      yPercent: -50
    });

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      gsap.to(cursor, {
        x: clientX,
        y: clientY,
        duration: 0.1,
        overwrite: 'auto'
      });
      gsap.to(follower, {
        x: clientX,
        y: clientY,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    const onMouseEnter = () => setIsHovering(true);
    const onMouseLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', onMouseMove);

    const interactiveElements = document.querySelectorAll('a, button, .magnetic-target, [role="button"]');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    const observer = new MutationObserver(() => {
      const interactiveElements = document.querySelectorAll('a, button, .magnetic-target, [role="button"]');
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[1000001] shadow-[0_0_15px_rgba(115,144,114,0.8)]"
        style={{ pointerEvents: 'none' }}
      />
      <div
        ref={followerRef}
        className={`fixed top-0 left-0 w-10 h-10 border border-primary/30 rounded-full pointer-events-none z-[1000000] transition-transform duration-300 ease-out ${
          isHovering ? 'scale-[1.8] bg-primary/10 border-primary shadow-[0_0_30px_rgba(115,144,114,0.2)]' : 'scale-100'
        }`}
        style={{ pointerEvents: 'none' }}
      />
    </>
  );
}