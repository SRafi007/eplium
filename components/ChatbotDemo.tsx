'use client';

import { useState, useEffect, useRef } from 'react';
import { Globe, Smartphone, Code2, Megaphone, ArrowRight, CheckCircle2 } from 'lucide-react';

// =============================================================================
// TYPES & DATA
// =============================================================================

interface Service {
  id: string;
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  accentColor: string;
  borderColor: string;
  glowColor: string;
  iconColor: string;
}

const services: Service[] = [
  {
    id: 'web',
    icon: Globe,
    title: 'Web Development',
    tagline: 'Fast. Scalable. Beautiful.',
    description: 'From landing pages to complex web apps — we build sites that load instantly, look stunning, and convert visitors into customers.',
    features: ['Next.js & React', 'SEO-optimised', 'Mobile-first design', 'Performance audited'],
    accentColor: 'text-blue-400',
    borderColor: 'border-blue-500/30',
    glowColor: 'rgba(59,130,246,0.12)',
    iconColor: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'app',
    icon: Smartphone,
    title: 'App Development',
    tagline: 'iOS & Android, one codebase.',
    description: 'Native-quality mobile apps built with React Native or Flutter. Smooth, offline-ready, and published to both app stores.',
    features: ['React Native / Flutter', 'Push notifications', 'Offline support', 'App Store ready'],
    accentColor: 'text-purple-400',
    borderColor: 'border-purple-500/30',
    glowColor: 'rgba(139,92,246,0.12)',
    iconColor: 'from-purple-500 to-pink-500',
  },
  {
    id: 'software',
    icon: Code2,
    title: 'Custom Software',
    tagline: 'Built around your workflow.',
    description: 'CRMs, dashboards, internal tools, APIs — if off-the-shelf software doesn\'t cut it, we engineer exactly what you need.',
    features: ['Tailored to your process', 'API & integrations', 'Role-based access', 'Scalable architecture'],
    accentColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/30',
    glowColor: 'rgba(16,185,129,0.12)',
    iconColor: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'marketing',
    icon: Megaphone,
    title: 'Digital Marketing',
    tagline: 'Growth that compounds.',
    description: 'SEO, social media, paid ads, and content — we run data-driven campaigns that bring qualified traffic and turn it into revenue.',
    features: ['SEO & content', 'Paid ads (Google/Meta)', 'Social media', 'Monthly reporting'],
    accentColor: 'text-orange-400',
    borderColor: 'border-orange-500/30',
    glowColor: 'rgba(249,115,22,0.12)',
    iconColor: 'from-orange-500 to-yellow-500',
  },
];

// =============================================================================
// SERVICE VISUAL (right side)
// =============================================================================

interface ServiceVisualProps {
  service: Service;
}

const ServiceVisual = ({ service }: ServiceVisualProps) => {
  const Icon = service.icon;
  return (
    <div className="relative flex flex-col items-center justify-center p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] min-h-[320px]">
      {/* Glow */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 40%, ${service.glowColor} 0%, transparent 65%)` }}
      />

      {/* Icon circle */}
      <div className={`relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br ${service.iconColor} flex items-center justify-center mb-6 shadow-xl`}>
        <Icon className="w-11 h-11 text-white" />
      </div>

      {/* Title + tagline */}
      <h3 className={`relative z-10 text-2xl font-bold text-white mb-1 text-center`}>{service.title}</h3>
      <p className={`relative z-10 text-sm font-medium ${service.accentColor} mb-6 text-center`}>{service.tagline}</p>

      {/* Feature chips */}
      <div className="relative z-10 flex flex-wrap gap-2 justify-center">
        {service.features.map((f) => (
          <span
            key={f}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-gray-400"
          >
            <CheckCircle2 className={`w-3 h-3 ${service.accentColor}`} />
            {f}
          </span>
        ))}
      </div>
    </div>
  );
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function ChatbotDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Auto-cycle every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Scroll-triggered reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const active = services[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background noise */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Left: Text content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">What We Build</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Four Services.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                One Partner.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
              {active.description}
            </p>

            {/* Service selector tabs */}
            <div className="flex flex-col gap-2 mb-8">
              {services.map((svc, idx) => {
                const SvcIcon = svc.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={svc.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-left transition-all duration-300 ${isActive
                      ? 'bg-white/[0.06] border border-white/[0.12]'
                      : 'bg-transparent border border-transparent hover:bg-white/[0.03]'
                      }`}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${svc.iconColor} flex items-center justify-center flex-shrink-0 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                      <SvcIcon className="w-4 h-4 text-white" />
                    </div>
                    <span className={`text-sm font-semibold transition-colors ${isActive ? 'text-white' : 'text-gray-500'}`}>
                      {svc.title}
                    </span>
                    {isActive && (
                      <ArrowRight className={`w-4 h-4 ml-auto ${svc.accentColor}`} />
                    )}
                  </button>
                );
              })}
            </div>

            <a
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-sm font-bold rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              Explore All Services <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Service visual */}
          <div className="order-1 lg:order-2">
            <ServiceVisual service={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
