'use client';

import Link from 'next/link';
import {
    Briefcase,
    MapPin,
    Clock,
    ArrowRight,
    Zap,
    Globe,
    Heart,
    Sparkles
} from 'lucide-react';
import InfoSubtitle from '@/components/InfoSubtitle';

const SectionDivider = () => (
    <div className="w-full h-24 sm:h-32 opacity-20"
        style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px'
        }}
    />
);

interface JobPosition {
    id: string;
    title: string;
    department: string;
    location: string;
    type: string;
    tags: string[];
}

const openPositions: JobPosition[] = [
    {
        id: 'ai-eng-001',
        title: 'Senior AI Engineer',
        department: 'Engineering',
        location: 'Remote (Global)',
        type: 'Full-time',
        tags: ['Python', 'LLMs', 'RAG']
    },
    {
        id: 'fs-dev-002',
        title: 'Full Stack Developer',
        department: 'Engineering',
        location: 'Remote (APAC/Europe)',
        type: 'Full-time',
        tags: ['Next.js', 'Typescript', 'Supabase']
    },
    {
        id: 'growth-003',
        title: 'Growth Marketing Manager',
        department: 'Marketing',
        location: 'Remote (US/Canada)',
        type: 'Full-time',
        tags: ['B2B SaaS', 'SEO', 'HubSpot']
    },
    {
        id: 'ux-004',
        title: 'Product Designer',
        department: 'Design',
        location: 'Remote (Global)',
        type: 'Contract',
        tags: ['Figma', 'UI/UX', 'Systems']
    }
];

export default function CareersPage() {
    return (
        <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30">

            {/* --- Section 1: Hero --- */}
            <section className="py-24 sm:py-32 px-6 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                    <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
                    <span className="text-sm font-medium text-gray-400 tracking-wide uppercase">We are hiring</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-6 flex flex-col sm:block items-center justify-center">
                    Join the <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 inline-flex items-center gap-1">
                        Revolution
                        <InfoSubtitle content="Help us build the autonomous workforce of tomorrow. We're looking for visionaries, not just employees." />
                    </span>
                </h1>
            </section>

            <SectionDivider />

            {/* --- Section 2: Why Works Here --- */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {[
                        { icon: Globe, title: 'Remote First', desc: 'Work from anywhere. We care about output, not timezones.' },
                        { icon: Zap, title: 'High Impact', desc: 'Ship code that transforms businesses. No bureaucracy.' },
                        { icon: Heart, title: 'Competitive Pay', desc: 'Top-tier salary and equity packages for top-tier talent.' }
                    ].map((perk, i) => (
                        <div key={i} className="p-8 rounded-2xl border border-[#222] bg-[#111] hover:border-[#333] transition-all">
                            <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-[#333] flex items-center justify-center mb-6 text-purple-400">
                                <perk.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-medium mb-2">{perk.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{perk.desc}</p>
                        </div>
                    ))}
                </div>

                {/* --- Section 3: Open Positions --- */}
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-medium mb-12 text-center">Open Positions</h2>

                    <div className="space-y-4">
                        {openPositions.map((job) => (
                            <div key={job.id} className="group relative bg-[#111] border border-[#222] rounded-xl p-6 sm:p-8 hover:border-purple-500/30 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-6 cursor-pointer hover:bg-[#151515]">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                                            {job.title}
                                        </h3>
                                        <span className="px-2 py-0.5 rounded text-[10px] font-mono border border-[#333] text-gray-400 uppercase">
                                            {job.department}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4 sm:mb-0">
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="w-4 h-4" />
                                            {job.location}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-4 h-4" />
                                            {job.type}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex gap-2 mr-4 hidden lg:flex">
                                        {job.tags.map(tag => (
                                            <span key={tag} className="text-xs text-gray-500 bg-[#1a1a1a] px-2 py-1 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <button className="flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded-full bg-white/5 group-hover:bg-white group-hover:text-black transition-all">
                                        Apply Now <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-gray-500">
                            Don't see a role for you? <Link href="/contact" className="text-purple-400 hover:underline">Contact us</Link> directly.
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
}
