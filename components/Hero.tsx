'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight, Globe, Smartphone, Code2, TrendingUp, Layers,
  Search, ShoppingCart, Star, BarChart2, Share2, Zap,
  Layout, Mail, Server, Palette, MonitorSmartphone, Megaphone
} from 'lucide-react';

// =============================================================================
// TYPES & DATA
// =============================================================================

interface InteractivePill {
  id: string;
  text: string;
  icon: React.ReactNode;
  baseX: number;
  baseY: number;
  size: 'sm' | 'md' | 'lg';
  delay: number;
  floatSpeed: number;
  floatRange: number;
}

// Eplium service-related keywords with descriptive icons
const allPills: InteractivePill[] = [
  // Left side cluster
  { id: 'webdev', text: 'Web Development', icon: <Globe className="w-3 h-3" />, baseX: 5, baseY: 22, size: 'lg', delay: 0, floatSpeed: 1.2, floatRange: 5 },
  { id: 'appdev', text: 'App Development', icon: <Smartphone className="w-3 h-3" />, baseX: 8, baseY: 38, size: 'md', delay: 0.5, floatSpeed: 1.4, floatRange: 6 },
  { id: 'software', text: 'Custom Software', icon: <Code2 className="w-3 h-3" />, baseX: 4, baseY: 52, size: 'sm', delay: 1, floatSpeed: 1.3, floatRange: 4 },
  { id: 'marketing', text: 'Digital Marketing', icon: <Megaphone className="w-3 h-3" />, baseX: 10, baseY: 68, size: 'md', delay: 1.5, floatSpeed: 1.5, floatRange: 5 },
  { id: 'uiux', text: 'UI/UX Design', icon: <Layers className="w-3 h-3" />, baseX: 6, baseY: 82, size: 'lg', delay: 2, floatSpeed: 1.1, floatRange: 4 },

  // Right side cluster
  { id: 'seo', text: 'SEO Optimization', icon: <Search className="w-3 h-3" />, baseX: 88, baseY: 20, size: 'lg', delay: 0.3, floatSpeed: 1.3, floatRange: 5 },
  { id: 'ecommerce', text: 'E-Commerce', icon: <ShoppingCart className="w-3 h-3" />, baseX: 85, baseY: 35, size: 'md', delay: 0.8, floatSpeed: 1.4, floatRange: 6 },
  { id: 'branding', text: 'Branding', icon: <Star className="w-3 h-3" />, baseX: 92, baseY: 50, size: 'sm', delay: 1.2, floatSpeed: 1.2, floatRange: 4 },
  { id: 'analytics', text: 'Analytics', icon: <BarChart2 className="w-3 h-3" />, baseX: 86, baseY: 65, size: 'md', delay: 1.8, floatSpeed: 1.5, floatRange: 5 },
  { id: 'social', text: 'Social Media', icon: <Share2 className="w-3 h-3" />, baseX: 90, baseY: 80, size: 'lg', delay: 2.2, floatSpeed: 1.1, floatRange: 4 },

  // Top scattered
  { id: 'fastdev', text: 'Fast Delivery', icon: <Zap className="w-3 h-3" />, baseX: 22, baseY: 12, size: 'sm', delay: 0.4, floatSpeed: 1.6, floatRange: 7 },
  { id: 'responsive', text: 'Responsive Design', icon: <MonitorSmartphone className="w-3 h-3" />, baseX: 72, baseY: 10, size: 'sm', delay: 0.9, floatSpeed: 1.4, floatRange: 5 },

  // Bottom scattered
  { id: 'landing', text: 'Landing Pages', icon: <Layout className="w-3 h-3" />, baseX: 18, baseY: 88, size: 'md', delay: 1.4, floatSpeed: 1.3, floatRange: 5 },
  { id: 'email', text: 'Email Marketing', icon: <Mail className="w-3 h-3" />, baseX: 78, baseY: 90, size: 'md', delay: 1.9, floatSpeed: 1.2, floatRange: 4 },

  // Middle-left and middle-right
  { id: 'fullstack', text: 'Full Stack Dev', icon: <Server className="w-3 h-3" />, baseX: 14, baseY: 45, size: 'lg', delay: 0.6, floatSpeed: 1.1, floatRange: 4 },
  { id: 'growth', text: 'Growth Strategy', icon: <TrendingUp className="w-3 h-3" />, baseX: 83, baseY: 42, size: 'lg', delay: 1.1, floatSpeed: 1.2, floatRange: 5 },

  // Additional decorative pills
  { id: 'design', text: 'Creative Design', icon: <Palette className="w-3 h-3" />, baseX: 12, baseY: 28, size: 'sm', delay: 2.5, floatSpeed: 1.5, floatRange: 6 },
  { id: 'mobile', text: 'Mobile Apps', icon: <Smartphone className="w-3 h-3" />, baseX: 80, baseY: 28, size: 'sm', delay: 2.8, floatSpeed: 1.4, floatRange: 5 },
];



// =============================================================================
// HOOKS
// =============================================================================

// Mouse position hook with VERY smooth interpolation
const useMousePosition = () => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [smoothPos, setSmoothPos] = useState({ x: 0.5, y: 0.5 });
  const frameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Extra smooth interpolation (slower lerp factor)
  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const animate = () => {
      setSmoothPos(prev => ({
        x: lerp(prev.x, mousePos.x, 0.04), // Even slower for ultra-smooth
        y: lerp(prev.y, mousePos.y, 0.04),
      }));
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [mousePos]);

  return smoothPos;
};



// =============================================================================
// PILL COMPONENT
// =============================================================================

interface PillProps {
  pill: InteractivePill;
  mousePos: { x: number; y: number };
  time: number;
}

const InteractivePillComponent = ({ pill, mousePos, time }: PillProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Calculate distance from mouse
  const pillCenterX = pill.baseX / 100;
  const pillCenterY = pill.baseY / 100;
  const distX = mousePos.x - pillCenterX;
  const distY = mousePos.y - pillCenterY;
  const distance = Math.sqrt(distX * distX + distY * distY);

  // Smoother magnetic repulsion effect (gentler push)
  const maxRepulsion = 20; // reduced from 30
  const repulsionRadius = 0.2; // 20% of screen
  const repulsionFactor = Math.max(0, 1 - distance / repulsionRadius);
  const easeOut = repulsionFactor * repulsionFactor; // Eased push
  const repulsionX = -distX * easeOut * maxRepulsion * (pill.size === 'lg' ? 1.3 : 1);
  const repulsionY = -distY * easeOut * maxRepulsion * (pill.size === 'lg' ? 1.3 : 1);

  // Slower floating animation
  const floatY = Math.sin((time / 1000) * pill.floatSpeed + pill.delay * Math.PI) * pill.floatRange;
  const floatX = Math.cos((time / 1000) * pill.floatSpeed * 0.6 + pill.delay * Math.PI) * (pill.floatRange * 0.4);

  // Gentler parallax based on mouse position
  const parallaxStrength = pill.size === 'lg' ? 8 : pill.size === 'md' ? 15 : 22;
  const parallaxX = (mousePos.x - 0.5) * parallaxStrength;
  const parallaxY = (mousePos.y - 0.5) * parallaxStrength;

  // Combined transform
  const transformX = floatX + repulsionX - parallaxX;
  const transformY = floatY + repulsionY - parallaxY;

  // Smooth opacity based on distance
  const baseOpacity = pill.size === 'lg' ? 0.75 : pill.size === 'md' ? 0.55 : 0.4;
  const hoverOpacity = distance < 0.12 ? 0.85 : baseOpacity;
  const finalOpacity = isHovered ? 1 : hoverOpacity;

  // Smooth scale effect
  const hoverScale = isHovered ? 1.12 : distance < 0.12 ? 1.03 : 1;

  // Size classes
  const sizeClasses = {
    sm: 'text-[10px] px-2.5 py-1.5',
    md: 'text-xs px-3 py-2',
    lg: 'text-sm px-4 py-2.5',
  };

  return (
    <div
      className="absolute cursor-pointer group"
      style={{
        left: `${pill.baseX}%`,
        top: `${pill.baseY}%`,
        transform: `translate(${transformX}px, ${transformY}px) scale(${hoverScale})`,
        opacity: finalOpacity,
        zIndex: isHovered ? 50 : 10,
        transition: 'transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1), opacity 0.5s ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          flex items-center gap-2 rounded-full backdrop-blur-md
          border
          ${sizeClasses[pill.size]}
          ${isHovered
            ? 'bg-white/15 border-white/30 text-white shadow-lg shadow-white/10'
            : distance < 0.12
              ? 'bg-white/8 border-white/15 text-gray-300'
              : 'bg-white/[0.03] border-white/[0.08] text-gray-500'
          }
        `}
        style={{
          transition: 'all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)',
        }}
      >
        <span
          className={`${isHovered ? 'text-blue-400' : 'text-gray-500'}`}
          style={{ transition: 'color 0.4s ease' }}
        >
          {pill.icon}
        </span>
        <span className="font-medium tracking-wide whitespace-nowrap">{pill.text}</span>

        {/* Glow effect on hover */}
        {isHovered && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl -z-10" />
        )}
      </div>
    </div>
  );
};

// =============================================================================
// CURSOR GLOW COMPONENT
// =============================================================================

const CursorGlow = ({ mousePos }: { mousePos: { x: number; y: number } }) => {
  return (
    <>
      {/* Main cursor glow */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          left: `${mousePos.x * 100}%`,
          top: `${mousePos.y * 100}%`,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, rgba(139, 92, 246, 0.03) 40%, transparent 70%)',
          transition: 'left 0.15s ease-out, top 0.15s ease-out',
        }}
      />
      {/* Secondary glow trail */}
      <div
        className="absolute w-[250px] h-[250px] rounded-full pointer-events-none"
        style={{
          left: `${mousePos.x * 100}%`,
          top: `${mousePos.y * 100}%`,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.04) 0%, transparent 60%)',
          transition: 'left 0.2s ease-out, top 0.2s ease-out',
        }}
      />
    </>
  );
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function Hero() {
  const [time, setTime] = useState(0);
  const [pulseActive, setPulseActive] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const mousePos = useMousePosition();

  // Mark as mounted after hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Slower animation time for floating pills (client-side only to avoid hydration mismatch)
  useEffect(() => {
    let animFrame: number;
    const startTime = performance.now();

    const animate = () => {
      setTime(performance.now() - startTime);
      animFrame = requestAnimationFrame(animate);
    };

    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  // System heartbeat pulse
  useEffect(() => {
    const pulse = () => {
      setPulseActive(true);
      setTimeout(() => setPulseActive(false), 1200);
    };

    const interval = setInterval(pulse, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] pt-24 sm:pt-28 lg:pt-16"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Animated gradient orbs that follow mouse smoothly */}
        <div
          className="absolute w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[60px] md:blur-[180px] will-change-transform"
          style={{
            left: `${15 + mousePos.x * 8}%`,
            top: `${-10 + mousePos.y * 8}%`,
            transition: 'left 1.5s ease-out, top 1.5s ease-out',
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[50px] md:blur-[150px] will-change-transform"
          style={{
            right: `${10 + (1 - mousePos.x) * 8}%`,
            bottom: `${-10 + (1 - mousePos.y) * 8}%`,
            transition: 'right 1.5s ease-out, bottom 1.5s ease-out',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] bg-pink-600/8 rounded-full blur-[40px] md:blur-[120px] will-change-transform"
          style={{
            left: `${40 + mousePos.x * 15}%`,
            top: `${30 + mousePos.y * 15}%`,
            transition: 'left 1.8s ease-out, top 1.8s ease-out',
          }}
        />

        {/* Pulse */}
        <div
          className={`absolute inset-0 bg-white/[0.008] ${pulseActive ? 'opacity-100' : 'opacity-0'}`}
          style={{ transition: 'opacity 1.2s ease-in-out' }}
        />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Interactive Pills - Desktop Only (render after mount to avoid hydration mismatch) */}
      {isMounted && (
        <div className="absolute inset-0 hidden lg:block">
          {allPills.map((pill) => (
            <InteractivePillComponent
              key={pill.id}
              pill={pill}
              mousePos={mousePos}
              time={time}
            />
          ))}
        </div>
      )}

      {/* Central Content */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-4 leading-[1.05]">
          <span className="block mb-2">Scale</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 pb-1">
            Your Business
          </span>

        </h1>



        {/* Mobile Pills Preview */}
        <div className="lg:hidden mb-8 overflow-hidden">
          <div className="flex gap-2 justify-center flex-wrap px-4">
            {allPills.slice(0, 6).map((pill) => (
              <div
                key={pill.id}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[10px] text-gray-500"
              >
                <span className="text-gray-600">{pill.icon}</span>
                <span>{pill.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-16">
          <Link
            href="/contact"
            className="group relative px-8 py-4 bg-white text-black text-base font-bold rounded-full overflow-hidden hover:scale-[1.02] transition-all duration-500 w-full sm:w-auto text-center"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Start Your Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>

          <Link
            href="/portfolio"
            className="group px-8 py-4 bg-white/[0.03] border border-white/10 text-white text-base font-semibold rounded-full hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500 w-full sm:w-auto text-center backdrop-blur-sm"
          >
            View Our Work
          </Link>
        </div>


      </div>

      {/* Interaction Hint - Desktop */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-2 text-[10px] text-gray-600 uppercase tracking-widest opacity-40 hover:opacity-80 transition-opacity duration-500">
        <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" />
        Move cursor to interact
      </div>
    </section>
  );
}
