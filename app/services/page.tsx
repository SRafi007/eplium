'use client';

import {
  Globe,
  Smartphone,
  Code2,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  Search,
  ShoppingCart,
  Layout,
  Share2,
  BarChart2,
  Mail,
  Server,
  Layers,
  Database,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import InfoSubtitle from '@/components/InfoSubtitle';

// --- Shared Components ---

const SectionDivider = () => (
  <div className="w-full h-24 sm:h-32 opacity-20"
    style={{
      backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }}
  />
);

const DiagramContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full h-[300px] sm:h-[400px] bg-[#111] border border-[#222] rounded-2xl flex items-center justify-center relative overflow-hidden group">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
    {children}
  </div>
);

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">

      {/* --- Section 1: Intro --- */}
      <section id="top" className="py-24 sm:py-32 px-6 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <span className="text-sm font-medium text-gray-400 tracking-wide uppercase">What We Do</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-6 flex flex-col sm:block items-center justify-center">
          Everything You Need to<br className="hidden sm:block" />
          <span className="text-gray-400 inline-flex items-center gap-1">
            Build & Grow Online
            <InfoSubtitle content="From a blank idea to a live product with paying customers — Eplium handles web, app, software, and marketing under one roof." />
          </span>
        </h1>
      </section>

      <SectionDivider />

      {/* --- Section 2: Custom Web Development --- */}
      <section id="web" className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5">
            <Globe className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-400 tracking-wide">Web Development</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">Custom Web Development</h2>
          <p className="text-xl text-gray-500 font-light max-w-md">
            Bespoke websites and web applications built to perform. Fast, accessible, and designed to convert.
          </p>
          <ul className="space-y-3 pt-4">
            {[
              'Next.js, React & TypeScript',
              'SEO-optimised from the ground up',
              'Mobile-first, responsive design',
              'CMS integration & e-commerce',
              'Performance & accessibility audits',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-blue-500/80 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <DiagramContainer>
          <div className="flex flex-col items-center gap-6 relative z-10 px-8 w-full">
            {/* Browser mockup */}
            <div className="w-full max-w-xs bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
              <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#2a2a2a] bg-[#111]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="flex-1 mx-2 h-4 bg-[#222] rounded text-[9px] text-gray-600 flex items-center px-2">eplium.com/your-site</div>
              </div>
              <div className="p-3 space-y-2">
                <div className="h-8 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded border border-blue-500/10" />
                <div className="flex gap-2">
                  <div className="h-16 flex-1 bg-[#222] rounded" />
                  <div className="h-16 flex-1 bg-[#222] rounded" />
                  <div className="h-16 flex-1 bg-[#222] rounded" />
                </div>
                <div className="h-4 bg-[#222] rounded w-2/3" />
                <div className="h-3 bg-[#1a1a1a] rounded w-full" />
              </div>
            </div>
            <div className="flex gap-4 text-[10px] text-gray-600 uppercase tracking-widest">
              <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-blue-400" /> Fast</span>
              <span className="flex items-center gap-1"><Layout className="w-3 h-3 text-purple-400" /> Responsive</span>
              <span className="flex items-center gap-1"><Search className="w-3 h-3 text-cyan-400" /> SEO</span>
            </div>
          </div>
        </DiagramContainer>
      </section>

      <SectionDivider />

      {/* --- Section 3: Custom App Development --- */}
      <section id="app" className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/5">
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-400 tracking-wide">App Development</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">Custom App Development</h2>
          <p className="text-xl text-gray-500 font-light max-w-md">
            Native-quality iOS and Android apps from a single codebase. Smooth, reliable, and ready for the App Store.
          </p>
          <ul className="space-y-3 pt-4">
            {[
              'React Native & Flutter',
              'iOS & Android deployment',
              'Push notifications & offline mode',
              'Secure user authentication',
              'App Store submission support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-purple-500/80 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <DiagramContainer>
          <div className="flex items-center gap-8 relative z-10">
            {/* Phone mockup */}
            <div className="w-[90px] bg-[#1a1a1a] border border-[#2a2a2a] rounded-[18px] overflow-hidden">
              <div className="h-3 flex justify-center items-center bg-[#111]">
                <div className="w-8 h-1.5 bg-[#333] rounded-full" />
              </div>
              <div className="p-1.5 space-y-1.5">
                <div className="h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-500/10 flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-purple-400" />
                </div>
                <div className="h-3 bg-[#222] rounded w-full" />
                <div className="h-3 bg-[#222] rounded w-3/4" />
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-8 bg-[#222] rounded" />
                  <div className="h-8 bg-[#222] rounded" />
                </div>
              </div>
              <div className="h-4 flex justify-center items-center">
                <div className="w-6 h-1 bg-[#333] rounded-full" />
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-col gap-3">
              {[
                { label: 'iOS', color: 'text-blue-400 border-blue-500/30' },
                { label: 'Android', color: 'text-green-400 border-green-500/30' },
                { label: 'Cross-Platform', color: 'text-purple-400 border-purple-500/30' },
              ].map((b) => (
                <div key={b.label} className={`px-3 py-1.5 rounded-lg bg-[#1a1a1a] border ${b.color} text-xs font-mono`}>
                  {b.label}
                </div>
              ))}
            </div>
          </div>
        </DiagramContainer>
      </section>

      <SectionDivider />

      {/* --- Section 4: Custom Software --- */}
      <section id="software" className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-400 tracking-wide">Custom Software</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">Custom Software Development</h2>
          <p className="text-xl text-gray-500 font-light max-w-md">
            When off-the-shelf tools don't fit, we engineer exactly what you need — CRMs, dashboards, internal tools, APIs.
          </p>
          <ul className="space-y-3 pt-4">
            {[
              'Business process automation',
              'Admin dashboards & data tools',
              'REST API & third-party integrations',
              'Role-based access control',
              'Scalable cloud architecture',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-emerald-500/80 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <DiagramContainer>
          <div className="relative flex items-center justify-center w-full h-full">
            {/* Center node */}
            <div className="w-20 h-20 rounded-full bg-[#111] border border-emerald-500/30 flex items-center justify-center z-10 relative shadow-[0_0_40px_-10px_rgba(16,185,129,0.2)]">
              <Database className="w-8 h-8 text-emerald-500" />
            </div>
            {/* Orbiting nodes */}
            <div className="absolute inset-0 flex items-center justify-center">
              {[
                { icon: Server, label: 'API', angle: 0 },
                { icon: Layers, label: 'UI', angle: 120 },
                { icon: Code2, label: 'Logic', angle: 240 },
              ].map(({ icon: Icon, label, angle }) => {
                const r = 90;
                const x = r * Math.cos((angle * Math.PI) / 180);
                const y = r * Math.sin((angle * Math.PI) / 180);
                return (
                  <div
                    key={label}
                    className="absolute w-12 h-12 bg-[#1a1a1a] border border-[#333] rounded-xl flex flex-col items-center justify-center gap-0.5"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                  >
                    <Icon className="w-4 h-4 text-gray-400" />
                    <span className="text-[8px] text-gray-600 font-mono">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </DiagramContainer>
      </section>

      <SectionDivider />

      {/* --- Section 5: Digital Marketing --- */}
      <section id="marketing" className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/20 bg-orange-500/5">
            <Megaphone className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-400 tracking-wide">Digital Marketing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">Digital Marketing</h2>
          <p className="text-xl text-gray-500 font-light max-w-md">
            Data-driven campaigns that bring qualified traffic and turn it into revenue — SEO, ads, social, and content.
          </p>
          <ul className="space-y-3 pt-4">
            {[
              'SEO & technical site audits',
              'Google & Meta paid ads',
              'Social media management',
              'Email marketing & automation',
              'Monthly analytics reporting',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-orange-500/80 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <DiagramContainer>
          <div className="flex flex-col items-center gap-4 relative z-10 w-full max-w-[220px]">
            {/* Funnel */}
            <div className="w-full h-11 bg-[#1a1a1a] border border-[#333] rounded-lg flex items-center justify-between px-4">
              <span className="text-xs text-gray-500 flex items-center gap-1.5"><Search className="w-3 h-3" /> SEO Traffic</span>
              <span className="text-xs font-mono text-gray-400">↑</span>
            </div>
            <div className="h-3 w-[2px] bg-[#333]" />
            <div className="w-[85%] h-11 bg-[#1a1a1a] border border-orange-500/20 rounded-lg flex items-center justify-between px-4">
              <span className="text-xs text-orange-400 flex items-center gap-1.5"><Share2 className="w-3 h-3" /> Social</span>
              <span className="text-xs font-mono text-orange-400">↑</span>
            </div>
            <div className="h-3 w-[2px] bg-[#333]" />
            <div className="w-[70%] h-11 bg-[#1a1a1a] border border-[#333] rounded-lg flex items-center justify-between px-4">
              <span className="text-xs text-gray-500 flex items-center gap-1.5"><Mail className="w-3 h-3" /> Email</span>
              <span className="text-xs font-mono text-gray-400">↑</span>
            </div>
            <div className="h-3 w-[2px] bg-[#333]" />
            <div className="w-[55%] h-11 bg-[#1a1a1a] border border-[#333] rounded-lg flex items-center justify-center bg-white/5">
              <BarChart2 className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </DiagramContainer>
      </section>

      <SectionDivider />

      {/* --- Section 6: E-Commerce --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5">
            <ShoppingCart className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400 tracking-wide">E-Commerce</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">E-Commerce Solutions</h2>
          <p className="text-xl text-gray-500 font-light max-w-md">
            Online stores built to sell. Fast, secure checkouts, inventory management, and conversion-focused design.
          </p>
          <ul className="space-y-3 pt-4">
            {[
              'Shopify, WooCommerce, or custom',
              'Secure payment gateways',
              'Inventory & order management',
              'Product catalogue & search',
              'Conversion rate optimisation',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-cyan-500/80 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <DiagramContainer>
          <div className="flex flex-col items-center gap-4 relative z-10 w-full max-w-xs px-4">
            {/* Store card */}
            <div className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#222] rounded-lg" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 bg-[#222] rounded w-3/4" />
                  <div className="h-2 bg-[#222] rounded w-1/2" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">$49.00</span>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-[10px] text-cyan-400">
                  <ShoppingCart className="w-3 h-3" /> Add to Cart
                </button>
              </div>
            </div>
            <div className="w-full bg-[#1a1a1a] border border-cyan-500/20 rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-xs text-gray-500">Secure checkout</span>
              <div className="flex items-center gap-1.5 text-[10px] text-cyan-400">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                SSL Active
              </div>
            </div>
          </div>
        </DiagramContainer>
      </section>

      {/* Final CTA */}
      <section className="py-32 flex justify-center text-center px-6">
        <div className="max-w-2xl space-y-8">
          <h2 className="text-4xl font-semibold tracking-tight">Not sure where to start?</h2>
          <p className="text-gray-500">Tell us about your project and we&apos;ll suggest the right solution.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors inline-flex items-center gap-2">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/portfolio" className="px-8 py-3 border border-white/20 rounded-full font-medium hover:bg-white/5 transition-colors">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
