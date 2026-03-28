'use client';

import {
  Globe,
  Smartphone,
  Code2,
  Megaphone,
  TrendingUp,
  Target,
  Users,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import Link from 'next/link';

// --- Shared Components ---

const SectionDivider = () => (
  <div className="w-full h-24 sm:h-32 opacity-20"
    style={{
      backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }}
  />
);

const DiagramContainer = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`w-full bg-[#111] border border-[#222] rounded-3xl flex items-center justify-center relative overflow-hidden group ${className}`}>
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
    {children}
  </div>
);

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30">

      {/* --- Section 1: Manifesto (Hero) --- */}
      <section className="min-h-[80vh] flex flex-col justify-center px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-sm font-medium text-gray-400 tracking-wide uppercase">Who We Are</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-white mb-12">
            BUILD. LAUNCH.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-90">
              GROW.
            </span>
          </h1>

          <div className="grid md:grid-cols-2 gap-12 text-lg sm:text-xl text-gray-500 font-light leading-relaxed max-w-4xl">
            <p>
              Eplium is a digital product studio. We partner with founders, startups, and businesses to turn ideas into real software — fast, clean, and built to scale.
            </p>
            <p>
              We don't do bloated retainers or generic templates. We build custom web apps, mobile apps, software, and run the marketing that fills them with users.
            </p>
          </div>
        </div>

        {/* Abstract background element */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 opacity-10 pointer-events-none">
          <svg width="800" height="800" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="0.5" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.5" />
          </svg>
        </div>
      </section>

      <SectionDivider />

      {/* --- Section 2: What We Do --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-3xl font-medium tracking-tight mb-4">What We Build</h2>
          <p className="text-gray-500 max-w-xl">
            Four focused services, one integrated team. Every project benefits from our full stack of expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Globe,
              title: 'Web Development',
              accent: 'text-blue-400',
              border: 'border-blue-500/20 group-hover:border-blue-500/40',
              glow: 'shadow-[0_0_50px_-10px_rgba(59,130,246,0.3)]',
              desc: 'Fast, scalable websites and web apps built with Next.js and React.',
            },
            {
              icon: Smartphone,
              title: 'App Development',
              accent: 'text-purple-400',
              border: 'border-purple-500/20 group-hover:border-purple-500/40',
              glow: 'shadow-[0_0_50px_-10px_rgba(139,92,246,0.3)]',
              desc: 'Cross-platform iOS and Android apps with React Native or Flutter.',
            },
            {
              icon: Code2,
              title: 'Custom Software',
              accent: 'text-emerald-400',
              border: 'border-emerald-500/20 group-hover:border-emerald-500/40',
              glow: 'shadow-[0_0_50px_-10px_rgba(16,185,129,0.3)]',
              desc: 'Bespoke tools, dashboards, and APIs built around your workflow.',
            },
            {
              icon: Megaphone,
              title: 'Digital Marketing',
              accent: 'text-orange-400',
              border: 'border-orange-500/20 group-hover:border-orange-500/40',
              glow: 'shadow-[0_0_50px_-10px_rgba(249,115,22,0.3)]',
              desc: 'SEO, paid ads, social media, and content that compound over time.',
            },
          ].map(({ icon: Icon, title, accent, border, glow, desc }) => (
            <div key={title} className="group">
              <DiagramContainer className={`h-48 mb-6 ${border} transition-colors`}>
                <div className={`w-20 h-20 rounded-full bg-[#0a0a0a] border ${border.split(' ')[0]} flex items-center justify-center ${glow}`}>
                  <Icon className={`w-9 h-9 ${accent}`} />
                </div>
              </DiagramContainer>
              <h3 className="text-xl font-bold mb-1">{title}</h3>
              <p className={`text-xs font-mono uppercase tracking-wider ${accent} mb-3`}>Eplium Service</p>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* --- Section 3: How We Work --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter mb-8 max-w-md">
              Straight talk.<br />
              <span className="text-gray-500">No fluff.</span>
            </h2>
            <p className="text-xl text-gray-500 font-light max-w-md">
              We keep things simple: clear scope, weekly updates, and code that actually ships. No surprises, no endless revisions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: Sparkles,
                title: 'Quality First',
                desc: 'We write tested, documented code that your team can maintain and scale without us.',
              },
              {
                icon: Target,
                title: 'Outcome Focused',
                desc: 'We ask what success looks like before we start — and measure everything against that.',
              },
              {
                icon: Users,
                title: 'True Partnership',
                desc: 'We work alongside you, not just for you. Regular demos, open Slack, full transparency.',
              },
              {
                icon: TrendingUp,
                title: 'Built to Grow',
                desc: 'Every product we build is architected to scale with your business, not hit a wall at 10k users.',
              },
            ].map((val, i) => (
              <div key={i} className="bg-[#111] p-8 rounded-2xl border border-[#222] hover:border-[#333] transition-colors">
                <val.icon className="w-8 h-8 text-white mb-6" />
                <h3 className="text-lg font-bold mb-3">{val.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* --- Section 4: Why Eplium --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight mb-4">Why Eplium?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">We're not a faceless agency. We're a focused team that cares about your product as much as you do.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            'End-to-end ownership — from design to deployment',
            'No outsourcing — everything built in-house',
            'Direct access to the people building your product',
            'Fixed-scope contracts — no invoice surprises',
            'Post-launch support & maintenance included',
            'Web, app, software, AND marketing in one place',
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 p-5 bg-[#111] rounded-xl border border-[#222]">
              <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-300 leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="py-32 flex justify-center text-center px-6 border-t border-white/5 bg-[#0e0e0e]">
        <div className="max-w-3xl space-y-10">
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tighter">
            Let&apos;s Build Something.
          </h2>
          <p className="text-xl text-gray-500">
            Whether you have a clear brief or just a rough idea — let&apos;s talk.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/contact" className="px-10 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center gap-2">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/portfolio" className="px-10 py-4 border border-white/10 rounded-full font-medium hover:bg-white/5 transition-colors">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
