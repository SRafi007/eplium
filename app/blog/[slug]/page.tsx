'use client';

import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Share2, Linkedin, Twitter, Facebook } from 'lucide-react';
import { blogPosts, BlogPost } from '../blogData';

export default function BlogPostPage() {
    const { slug } = useParams();
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-white">
                <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                <Link href="/blog" className="text-blue-500 hover:underline">Back to Blog</Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">

            {/* --- Progress Bar (Optional, simpler implementation) --- */}
            <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 origin-left scale-x-0 animate-[scrollProgress_1s_linear_forwards] z-50" />

            {/* --- Header / Hero --- */}
            <div className="relative pt-32 pb-12 sm:pb-20 px-6 max-w-4xl mx-auto text-center">
                {/* Back Link */}
                <div className="absolute top-24 left-6 lg:left-0 hidden sm:block">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 mb-8">
                    <span className="text-xs font-medium text-blue-400 uppercase tracking-wide">{post.category}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight mb-8 leading-tight">
                    {post.title}
                </h1>

                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                    </div>
                    <div className="w-1 h-1 rounded-full bg-gray-700" />
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                    </div>
                </div>
            </div>

            {/* --- Visual Wrapper (Optional: Reusing the visual type but as a banner) --- */}
            {/* We could add the graphic here if needed, but let's focus on the content legibility. 
          Maybe a subtle background gradient. */}

            <div className="max-w-3xl mx-auto px-6 pb-32">
                {/* Content Body */}
                <div className="space-y-8 sm:space-y-12 text-lg text-gray-300 font-light leading-relaxed">
                    {post.content.map((block, index) => {
                        switch (block.type) {
                            case 'header':
                                return (
                                    <h2 key={index} className="text-2xl sm:text-3xl font-medium text-white pt-8 first:pt-0">
                                        {block.text}
                                    </h2>
                                );
                            case 'paragraph':
                                return (
                                    <p key={index} className="whitespace-pre-line">
                                        {block.text}
                                    </p>
                                );
                            case 'list':
                                return (
                                    <ul key={index} className="space-y-3 pl-4 border-l-2 border-[#333] my-6">
                                        {block.items?.map((item, i) => (
                                            <li key={i} className="pl-4 text-gray-400">
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                );
                            case 'quote':
                                return (
                                    <blockquote key={index} className="px-6 py-4 bg-[#111] border border-[#222] rounded-xl italic text-gray-400 my-8">
                                        {block.text}
                                    </blockquote>
                                );
                            default:
                                return null;
                        }
                    })}
                </div>

                {/* --- Footer / Share --- */}
                <div className="mt-20 pt-10 border-t border-[#222] flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-gray-500 text-sm">
                        Share this article
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 rounded-full bg-[#1a1a1a] border border-[#333] hover:bg-white hover:text-black transition-colors text-gray-400">
                            <Linkedin className="w-5 h-5" />
                        </button>
                        <button className="p-2 rounded-full bg-[#1a1a1a] border border-[#333] hover:bg-white hover:text-black transition-colors text-gray-400">
                            <Twitter className="w-5 h-5" />
                        </button>
                        <button className="p-2 rounded-full bg-[#1a1a1a] border border-[#333] hover:bg-white hover:text-black transition-colors text-gray-400">
                            <Facebook className="w-5 h-5" />
                        </button>
                        <button className="p-2 rounded-full bg-[#1a1a1a] border border-[#333] hover:bg-white hover:text-black transition-colors text-gray-400">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

        </main>
    );
}
