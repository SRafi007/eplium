'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Mic, Activity, ChevronRight } from 'lucide-react';
import { blogPosts, BlogPost } from './blogData';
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

// --- Dynamic Visual Component ---

const BlogVisual = ({ type }: { type: BlogPost['visualType'] }) => {
    if (type === 'voice-waves') {
        return (
            <div className="w-full h-full bg-[#111] relative overflow-hidden flex items-center justify-center p-8 group-hover:bg-[#161616] transition-colors duration-500">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

                {/* Animated Sound Waves */}
                <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                        <div key={i}
                            className="w-3 bg-blue-500/50 rounded-full animate-pulse"
                            style={{
                                height: `${Math.random() * 40 + 20}px`,
                                animationDelay: `${i * 0.1}s`,
                                animationDuration: '1s'
                            }}
                        />
                    ))}
                </div>

                {/* Abstract Connection */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-blue-500/20 rounded-full animate-[ping_3s_linear_infinite]" />
            </div>
        );
    }

    if (type === 'process-flow') {
        return (
            <div className="w-full h-full bg-[#111] relative overflow-hidden flex items-center justify-center p-8 group-hover:bg-[#161616] transition-colors duration-500">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

                {/* Simple Flow Diagram */}
                <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-lg border border-gray-700 bg-[#1a1a1a] flex items-center justify-center">
                        <Mic className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="w-8 h-[2px] bg-gray-700 relative overflow-hidden">
                        <div className="absolute inset-0 bg-emerald-500/50 -translate-x-full animate-[shimmer_1.5s_infinite]" />
                    </div>
                    <div className="w-12 h-12 rounded-lg border border-emerald-500/30 bg-[#1a1a1a] flex items-center justify-center shadow-[0_0_15px_-5px_rgba(16,185,129,0.3)]">
                        <Activity className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div className="w-8 h-[2px] bg-gray-700 relative overflow-hidden">
                        <div className="absolute inset-0 bg-emerald-500/50 -translate-x-full animate-[shimmer_1.5s_infinite] delay-75" />
                    </div>
                    <div className="w-12 h-12 rounded-lg border border-gray-700 bg-[#1a1a1a] flex items-center justify-center">
                        <div className="w-4 h-4 rounded bg-gray-500/20" />
                    </div>
                </div>
            </div>
        );
    }

    return null;
};


export default function BlogPage() {
    return (
        <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">

            {/* --- Section 1: Header --- */}
            <section className="pt-32 pb-16 px-6 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                    <span className="text-sm font-medium text-gray-400 tracking-wide uppercase">Insights & Updates</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-6 flex flex-col sm:block items-center justify-center">
                    The Future of <br className="hidden sm:block" />
                    <span className="text-gray-400 inline-flex items-center gap-1">
                        Conversational AI
                        <InfoSubtitle content="Deep dives into voice technology, autonomous agents, and the evolving landscape of AI communication." />
                    </span>
                </h1>
            </section>

            <SectionDivider />

            {/* --- Section 2: Blog Grid --- */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
                    {blogPosts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
                            <article className="h-full flex flex-col bg-[#0f0f0f] border border-[#222] rounded-2xl overflow-hidden hover:border-[#333] transition-all hover:-translate-y-1 duration-300">
                                {/* Visual Area */}
                                <div className="aspect-[16/9] border-b border-[#222]">
                                    <BlogVisual type={post.visualType} />
                                </div>

                                {/* Content Area */}
                                <div className="p-6 sm:p-8 flex flex-col flex-1">
                                    <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider text-gray-500 mb-4">
                                        <span className="text-blue-400">{post.category}</span>
                                        <span>•</span>
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {post.date}
                                        </div>
                                    </div>

                                    <h2 className="text-2xl font-medium tracking-tight mb-4 group-hover:text-blue-400 transition-colors">
                                        {post.title}
                                    </h2>

                                    <p className="text-gray-500 font-light leading-relaxed mb-6 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2 text-gray-500">
                                            <Clock className="w-4 h-4" />
                                            {post.readTime}
                                        </div>
                                        <div className="flex items-center gap-1 text-white opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                                            Read Article
                                            <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </section>

            {/* --- Section 3: Newsletter/CTA --- */}
            <section className="py-24 px-6 max-w-4xl mx-auto text-center">
                <div className="p-8 sm:p-12 rounded-3xl bg-[#111] border border-[#222] relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />

                    <h3 className="text-2xl font-medium mb-4 relative z-10">Stay ahead of the curve</h3>
                    <p className="text-gray-500 font-light mb-8 max-w-lg mx-auto relative z-10">
                        Get the latest insights on web development, digital marketing, and building products that grow.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-6 py-3 bg-[#1a1a1a] border border-[#333] rounded-full text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 w-full sm:w-80"
                        />
                        <button className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

        </main>
    );
}
