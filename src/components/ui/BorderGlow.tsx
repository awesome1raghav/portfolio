"use client"

import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface BorderGlowProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
}

/**
 * @fileOverview A premium edge-reactive glow component.
 * Provides a subtle lighting effect that follows the cursor.
 */
export default function BorderGlow({
  children,
  className,
  glowColor = "115 144 114",
  backgroundColor = "rgba(58, 77, 57, 0.1)",
  borderRadius = 12,
  glowRadius = 25,
  glowIntensity = 0.5,
  coneSpread = 18,
  colors = ['#739072', '#4F6F52', '#3A4D39'],
}: BorderGlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: -2000, y: -2000 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setOpacity(glowIntensity);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("relative overflow-hidden transition-all duration-700", className)}
      style={{
        borderRadius: `${borderRadius}px`,
        backgroundColor,
      }}
    >
      {/* Surface Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: opacity * 0.3,
          borderRadius: `${borderRadius}px`,
          background: `radial-gradient(${glowRadius}rem circle at ${position.x}px ${position.y}px, rgba(${glowColor}, 0.2), transparent 80%)`,
        }}
      />
      
      {/* Edge Path Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity,
          borderRadius: `${borderRadius}px`,
          padding: '1px',
          background: `radial-gradient(${coneSpread}rem circle at ${position.x}px ${position.y}px, ${colors[0]}, ${colors[1] || colors[0]}, transparent 40%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}
