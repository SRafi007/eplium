'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Code2, Target, BarChart3 } from 'lucide-react';

// =============================================================================
// TYPES & DATA
// =============================================================================

interface Pillar {
  icon: React.ElementType;
  title: string;
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  angle: number;
}

const pillars: Pillar[] = [
  {
    icon: Code2,
    title: 'Custom Build',
    accentColor: 'text-cyan-400',
    gradientFrom: 'from-blue-500',
    gradientTo: 'to-cyan-400',
    angle: 270,
  },
  {
    icon: Target,
    title: 'Smart Strategy',
    accentColor: 'text-purple-400',
    gradientFrom: 'from-purple-500',
    gradientTo: 'to-pink-400',
    angle: 30,
  },
  {
    icon: BarChart3,
    title: 'Measurable Results',
    accentColor: 'text-emerald-400',
    gradientFrom: 'from-emerald-500',
    gradientTo: 'to-teal-400',
    angle: 150,
  },
];

// Reduced particle count for better performance
const particlePositions = [
  { left: 25, top: 30, delay: 0 },
  { left: 70, top: 25, delay: 1 },
  { left: 80, top: 60, delay: 2 },
  { left: 35, top: 75, delay: 3 },
];

// =============================================================================
// PILLAR NODE COMPONENT (Optimized)
// =============================================================================

interface PillarNodeProps {
  pillar: Pillar;
  index: number;
  isVisible: boolean;
  isHovered: boolean;
  onHover: (index: number | null) => void;
}

const PillarNode = React.memo(({ pillar, index, isVisible, isHovered, onHover }: PillarNodeProps) => {
  const Icon = pillar.icon;

  const radius = 42;
  const angleRad = (pillar.angle * Math.PI) / 180;
  const x = 50 + radius * Math.cos(angleRad);
  const y = 50 + radius * Math.sin(angleRad);

  return (
    <div
      className={`absolute gpu-accelerated transition-all duration-700 cursor-pointer ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        transitionDelay: `${index * 150}ms`,
      }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Icon circle */}
      <div
        className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'
          }`}
      >
        {/* Ring border */}
        <div
          className={`absolute inset-0 rounded-full border-2 transition-colors duration-300 ${isHovered ? 'border-white/40' : 'border-white/10'
            }`}
        />

        {/* Background with gradient */}
        <div className={`absolute inset-1 rounded-full bg-gradient-to-br ${pillar.gradientFrom} ${pillar.gradientTo} opacity-20`} />

        {/* Icon */}
        <Icon className={`w-7 h-7 md:w-8 md:h-8 ${pillar.accentColor}`} />
      </div>

      {/* Title */}
      <div
        className={`absolute whitespace-nowrap text-center transition-opacity duration-300 ${index === 0 ? '-bottom-12 left-1/2 -translate-x-1/2' :
          index === 1 ? '-left-4 top-1/2 -translate-y-1/2 translate-x-full' :
            '-right-4 top-1/2 -translate-y-1/2 -translate-x-full'
          }`}
      >
        <h3
          className={`text-lg md:text-xl font-bold transition-colors duration-300 ${isHovered ? 'text-white' : 'text-gray-300'
            }`}
        >
          {pillar.title}
        </h3>
      </div>
    </div>
  );
});

PillarNode.displayName = 'PillarNode';

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function ThreePillars() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Memoized hover handler
  const handleHover = useCallback((index: number | null) => {
    setHoveredIndex(index);
  }, []);

  // Intersection observer for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-cycle through pillars when not hovered
  useEffect(() => {
    if (hoveredIndex !== null) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pillars.length);
    }, 3000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [hoveredIndex]);

  const currentActive = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-[#0a0a0a] contain-paint"
    >
      {/* Background Effects - Optimized */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-8 md:mb-16 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
            How We
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400">
              Deliver
            </span>
          </h2>
        </div>

        {/* Orbital Container */}
        <div className="hidden md:block relative w-full max-w-2xl mx-auto aspect-square gpu-accelerated">
          {/* Orbital rings - simplified */}
          <div
            className={`absolute inset-[10%] rounded-full border border-white/5 transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'
              }`}
          />
          <div
            className={`absolute inset-[15%] rounded-full border border-white/[0.03] transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'
              }`}
          />

          {/* Center element - optimized */}
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}
          >
            {/* Rotating gradient ring - using optimized class */}
            <div className={`absolute inset-0 rounded-full animate-spin-slow ${isVisible ? 'animate-running' : 'animate-paused'}`}>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 opacity-15 blur-optimized-md" />
            </div>

            {/* Core circle */}
            <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xl md:text-2xl font-black text-white">Ep</div>
                <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest">lium</div>
              </div>
            </div>
          </div>

          {/* Connecting lines - simplified SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
            {pillars.map((pillar, index) => {
              const angleRad = (pillar.angle * Math.PI) / 180;
              const x = 50 + 42 * Math.cos(angleRad);
              const y = 50 + 42 * Math.sin(angleRad);

              return (
                <line
                  key={index}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  className={`transition-all duration-300 ${currentActive === index ? 'stroke-white/30' : 'stroke-white/5'
                    }`}
                  strokeWidth={currentActive === index ? 0.3 : 0.1}
                />
              );
            })}
          </svg>

          {/* Pillar nodes */}
          {pillars.map((pillar, index) => (
            <PillarNode
              key={pillar.title}
              pillar={pillar}
              index={index}
              isVisible={isVisible}
              isHovered={currentActive === index}
              onHover={handleHover}
            />
          ))}

          {/* Floating particles - reduced count, using optimized animation */}
          <div className={`absolute inset-0 pointer-events-none ${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}>
            {particlePositions.map((particle, i) => (
              <div
                key={i}
                className={`absolute w-1 h-1 rounded-full bg-white/20 animate-float-optimized ${isVisible ? 'animate-running' : 'animate-paused'}`}
                style={{
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  animationDelay: `${particle.delay}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Mobile: Show titles below for better readability */}
        <div className="md:hidden mt-8 flex flex-col items-center gap-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.title}
                className={`flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 ${currentActive === index
                  ? 'bg-white/10 border border-white/20'
                  : 'bg-white/5 border border-white/5'
                  }`}
                onClick={() => setHoveredIndex(index)}
              >
                <Icon className={`w-5 h-5 ${pillar.accentColor}`} />
                <span className={`font-semibold transition-colors ${currentActive === index ? 'text-white' : 'text-gray-400'}`}>
                  {pillar.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}