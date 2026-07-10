'use client';

import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Globe,
  ShieldCheck,
  Zap,
  Code
} from 'lucide-react';
import Link from 'next/link';
import { portfolioProjects } from './portfolioData';

import InfoSubtitle from '@/components/InfoSubtitle';

// --- Shared Components (Duplicated for standalone consistency) ---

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

// --- Helpers ---

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'AI Products': return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
    case 'Customer AI': return 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10';
    case 'Sales Agents': return 'text-purple-400 border-purple-500/30 bg-purple-500/10';
    case 'Ops Automation': return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    default: return 'text-gray-400 border-gray-500/30 bg-gray-500/10';
  }
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'AI Products': return Cpu;
    case 'Customer AI': return Globe;
    case 'Sales Agents': return TrendingUp;
    case 'Ops Automation': return Zap;
    case 'VR/AR': return Code;
    default: return ShieldCheck;
  }
};

export default function PortfolioPage() {
  // Filter only featured projects for the main visual flow
  const featuredProjects = portfolioProjects.filter(p => p.featured);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30">

      {/* --- Section 1: Intro (Center) --- */}
      <section className="py-24 sm:py-32 px-6 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-purple-500"></span>
          <span className="text-sm font-medium text-gray-400 tracking-wide uppercase">Selected Works</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-6 flex flex-col sm:block items-center justify-center">
          Innovation in <br className="hidden sm:block" />
          <span className="text-gray-400 inline-flex items-center gap-1">
            Action
            <InfoSubtitle content="Real-world results delivered through autonomous agents and intelligent infrastructure." />
          </span>
        </h1>
      </section>

      <SectionDivider />

      {/* --- Project Sections --- */}
      {featuredProjects.map((project, index) => {
        const colors = getCategoryColor(project.category);
        const Icon = getCategoryIcon(project.category);

        return (
          <div key={project.id}>
            <section className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Side (Left) */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium uppercase tracking-wider w-fit ${colors}`}>
                    <Icon className="w-3 h-3" />
                    {project.category}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">
                    {project.title}
                  </h2>
                  {project.client && (
                    <p className="text-sm text-gray-500 uppercase tracking-widest font-mono">Client: {project.client}</p>
                  )}
                </div>

                <p className="text-xl text-gray-500 font-light max-w-md leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics / Results */}
                {project.results && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                    {project.results.map((res, i) => (
                      <div key={i} className="flex flex-col">
                        <span className="text-2xl font-semibold text-white tracking-tight">{res.value}</span>
                        <span className="text-xs text-gray-500 uppercase tracking-wide mt-1">{res.metric}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.slice(0, 4).map(tech => (
                    <span key={tech} className="px-3 py-1 bg-[#1a1a1a] text-gray-400 rounded-md text-xs border border-[#222]">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <div className="pt-4">
                    <Link href={project.link} className={`inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all ${colors.split(' ')[0]}`}>
                      View Live Project
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Visual Side (Right) - Abstract Representation */}
              <DiagramContainer>
                <div className="relative w-full h-full flex items-center justify-center p-8">
                  {/* Window Frame */}
                  <div className="w-full max-w-sm aspect-[4/3] bg-[#0f0f0f] border border-[#222] rounded-xl relative shadow-2xl flex flex-col overflow-hidden group-hover:border-[#333] transition-colors">
                    {/* Header Bar */}
                    <div className="h-8 border-b border-[#222] flex items-center px-4 gap-2 bg-[#141414]">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                    </div>

                    {/* Content Body */}
                    <div className="flex-1 p-6 flex flex-col items-center justify-center relative">
                      <div className={`absolute inset-0 bg-gradient-to-br ${colors.split(' ')[2].replace('bg-', 'from-').replace('/10', '/5')} to-transparent opacity-50`} />

                      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 ${colors} border`}>
                        <Icon className="w-10 h-10" />
                      </div>
                      <div className="h-2 w-24 bg-[#222] rounded-full mb-2" />
                      <div className="h-2 w-16 bg-[#222] rounded-full" />

                      {/* Floating Elements */}
                      <div className="absolute top-4 right-4 w-8 h-8 rounded bg-[#1a1a1a] border border-[#222] animate-pulse" />
                      <div className="absolute bottom-6 left-6 w-12 h-6 rounded bg-[#1a1a1a] border border-[#222]" />
                    </div>
                  </div>

                  {/* Decorative Background Elements */}
                  <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-[60px] opacity-20 ${colors.split(' ')[0].replace('text-', 'bg-')}`} />
                </div>
              </DiagramContainer>
            </section>

            <SectionDivider />
          </div>
        );
      })}

      {/* --- CTA --- */}
      <section className="py-32 flex justify-center text-center px-6">
        <div className="max-w-2xl space-y-8">
          <h2 className="text-4xl font-semibold tracking-tight">Ready to build your own?</h2>
          <div className="flex items-center justify-center gap-4">
            <Link href="/contact" className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors">
              Start a Project
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
