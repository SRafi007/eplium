'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// =============================================================================
// TYPES & DATA
// =============================================================================

interface IntelligenceState {
    id: number;
    label: string;
    title: string;
    description: string;
    systemHighlight: string[];
}

const intelligenceStates: IntelligenceState[] = [
    {
        id: 1,
        label: 'DISCOVERY',
        title: 'We Learn Your Business Inside Out',
        description: 'Before writing a line of code, we dig into your goals, users, and constraints. Clear scope means zero surprises at the end.',
        systemHighlight: ['Requirements mapping', 'User research', 'Tech scoping'],
    },
    {
        id: 2,
        label: 'DESIGN',
        title: 'Architecture & UX That Makes Sense',
        description: 'We wireframe, prototype, and validate before building. The right foundation ensures the product is fast to ship and easy to scale.',
        systemHighlight: ['Wireframes & prototypes', 'System architecture', 'Design review'],
    },
    {
        id: 3,
        label: 'BUILD',
        title: 'Code That Ships Clean and Fast',
        description: 'Agile sprints with regular demos — you see progress every week. We write tested, maintainable code with full documentation.',
        systemHighlight: ['Sprint delivery', 'Code review', 'CI/CD pipeline'],
    },
    {
        id: 4,
        label: 'LAUNCH',
        title: 'Go Live and Keep Growing',
        description: 'We handle deployment, post-launch monitoring, and ongoing support. Growth doesn\'t stop at launch — neither do we.',
        systemHighlight: ['Deployment', 'Performance monitoring', 'Ongoing support'],
    },
];

// =============================================================================
// DESKTOP STATE COMPONENT (Memoized)
// =============================================================================

interface DesktopStateProps {
    state: IntelligenceState;
    isActive: boolean;
}

const DesktopStateItem = React.memo(({ state, isActive }: DesktopStateProps) => {
    return (
        <div
            className={`relative py-16 md:py-20 gpu-accelerated transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-20'
                }`}
            style={{
                transform: isActive ? 'translateY(0)' : 'translateY(10px)',
            }}
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-6">
                    {/* State Label */}
                    <div className="inline-flex items-center gap-3">
                        <span className="text-[10px] font-bold tracking-[0.3em] text-blue-400/80 uppercase">
                            State {state.id}
                        </span>
                        <span className="text-[10px] font-mono tracking-widest text-gray-600">
                            {state.label}
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
                        {state.title}
                    </h3>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl">
                        {state.description}
                    </p>

                    {/* System Highlight */}
                    <div className="flex flex-wrap gap-3 pt-2">
                        {state.systemHighlight.map((item, idx) => (
                            <span
                                key={idx}
                                className="inline-flex items-center px-3 py-1.5 bg-white/[0.03] border border-white/[0.08] rounded text-xs font-mono text-gray-500 tracking-wide"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Right Glow Effect - Simplified */}
                <div className="hidden lg:flex items-center justify-center relative h-64">
                    <div
                        className={`absolute w-64 h-64 rounded-full blur-optimized-lg transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'
                            }`}
                        style={{
                            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, rgba(139, 92, 246, 0.04) 50%, transparent 70%)',
                        }}
                    />
                </div>
            </div>
        </div>
    );
});

DesktopStateItem.displayName = 'DesktopStateItem';

// =============================================================================
// FLOW LINE COMPONENT (Simplified)
// =============================================================================

interface FlowLineProps {
    activeState: number;
}

const FlowLine = React.memo(({ activeState }: FlowLineProps) => {
    const progress = (activeState / intelligenceStates.length) * 100;

    return (
        <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px">
            {/* Background line */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent" />

            {/* Progress line */}
            <div
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500/60 via-purple-500/40 to-blue-500/60 transition-all duration-300"
                style={{ height: `${progress}%` }}
            />

            {/* State markers */}
            {intelligenceStates.map((state, idx) => {
                const isActive = activeState === state.id;
                const isReached = activeState >= state.id;

                return (
                    <div
                        key={state.id}
                        className="absolute left-1/2 -translate-x-1/2"
                        style={{ top: `${(idx + 0.5) * 25}%` }}
                    >
                        <div
                            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${isActive
                                    ? 'bg-blue-500 border-blue-400 scale-125'
                                    : isReached
                                        ? 'bg-blue-500/50 border-blue-500/50'
                                        : 'bg-transparent border-white/10'
                                }`}
                        />
                    </div>
                );
            })}
        </div>
    );
});

FlowLine.displayName = 'FlowLine';

// =============================================================================
// MOBILE SLIDE COMPONENT (Memoized)
// =============================================================================

interface MobileSlideProps {
    state: IntelligenceState;
    isActive: boolean;
}

const MobileSlide = React.memo(({ state, isActive }: MobileSlideProps) => {
    return (
        <div
            className={`flex-shrink-0 w-full h-full flex flex-col justify-center px-6 py-8 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'
                }`}
        >
            {/* State Label */}
            <div className="mb-6">
                <span className="text-[10px] font-bold tracking-[0.3em] text-blue-400/80 uppercase">
                    State {state.id}
                </span>
                <span className="text-[10px] font-mono tracking-widest text-gray-600 ml-3">
                    {state.label}
                </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight tracking-tight mb-4">
                {state.title}
            </h3>

            {/* Description */}
            <p className="text-base text-gray-400 leading-relaxed mb-8">
                {state.description}
            </p>

            {/* System Highlight */}
            <div className="flex flex-wrap gap-2">
                {state.systemHighlight.map((item, idx) => (
                    <span
                        key={idx}
                        className="inline-flex items-center px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-[10px] font-mono text-gray-500 tracking-wide"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
});

MobileSlide.displayName = 'MobileSlide';

// =============================================================================
// MOBILE SWIPE CONTAINER
// =============================================================================

interface MobileSwipeProps {
    activeIndex: number;
    setActiveIndex: (idx: number) => void;
}

const MobileSwipeContainer = React.memo(({ activeIndex, setActiveIndex }: MobileSwipeProps) => {
    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    const minSwipeDistance = 50;

    const onTouchStart = useCallback((e: React.TouchEvent) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    }, []);

    const onTouchMove = useCallback((e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    }, []);

    const onTouchEnd = useCallback(() => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe && activeIndex < intelligenceStates.length - 1) {
            setActiveIndex(activeIndex + 1);
        }
        if (isRightSwipe && activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
        }
    }, [touchStart, touchEnd, activeIndex, setActiveIndex]);

    return (
        <div className="lg:hidden relative min-h-[70vh] flex flex-col">
            {/* Top Indicator */}
            <div className="flex items-center justify-center gap-2 py-6">
                {intelligenceStates.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === activeIndex
                                ? 'bg-blue-500 scale-125'
                                : idx < activeIndex
                                    ? 'bg-blue-500/50'
                                    : 'bg-white/10'
                            }`}
                        aria-label={`Go to state ${idx + 1}`}
                    />
                ))}
            </div>

            {/* Slides Container */}
            <div
                className="flex-1 relative overflow-hidden gpu-accelerated"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <div
                    className="absolute inset-0 flex transition-transform duration-300 ease-out"
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                    {intelligenceStates.map((state, idx) => (
                        <div key={state.id} className="w-full h-full flex-shrink-0">
                            <MobileSlide state={state} isActive={idx === activeIndex} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Micro-text */}
            <div className="py-4 text-center">
                <span className="text-[10px] font-mono tracking-widest text-gray-600 uppercase">
                    System state {activeIndex + 1} of {intelligenceStates.length}
                </span>
            </div>

            {/* Swipe Hint */}
            <div className="flex justify-center items-center gap-4 pb-6">
                <button
                    onClick={() => activeIndex > 0 && setActiveIndex(activeIndex - 1)}
                    className={`p-2 rounded-full border border-white/10 transition-all ${activeIndex > 0 ? 'text-gray-400 hover:bg-white/5' : 'text-gray-700 cursor-not-allowed'
                        }`}
                    disabled={activeIndex === 0}
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <span className="text-[9px] text-gray-600 uppercase tracking-widest">Swipe to navigate</span>
                <button
                    onClick={() => activeIndex < intelligenceStates.length - 1 && setActiveIndex(activeIndex + 1)}
                    className={`p-2 rounded-full border border-white/10 transition-all ${activeIndex < intelligenceStates.length - 1 ? 'text-gray-400 hover:bg-white/5' : 'text-gray-700 cursor-not-allowed'
                        }`}
                    disabled={activeIndex === intelligenceStates.length - 1}
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
});

MobileSwipeContainer.displayName = 'MobileSwipeContainer';

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function BusinessSolutions() {
    const [activeDesktopState, setActiveDesktopState] = useState(1);
    const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);

    // Single IntersectionObserver for all state items
    useEffect(() => {
        const stateElements = sectionRef.current?.querySelectorAll('[data-state-index]');
        if (!stateElements) return;

        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                        const index = parseInt(entry.target.getAttribute('data-state-index') || '0', 10);
                        setActiveDesktopState(index + 1);
                    }
                });
            },
            {
                threshold: [0.5],
                rootMargin: '-20% 0px -20% 0px',
            }
        );

        stateElements.forEach((el) => {
            observerRef.current?.observe(el);
        });

        return () => {
            observerRef.current?.disconnect();
        };
    }, []);

    // Memoized mobile index setter
    const handleMobileIndexChange = useCallback((idx: number) => {
        setMobileActiveIndex(idx);
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative py-24 md:py-32 overflow-hidden bg-[#0a0a0a] contain-paint"
        >
            {/* Background Noise Texture */}
            <div
                className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Subtle gradient orbs - optimized blur */}
            <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-optimized-lg pointer-events-none" />
            <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-optimized-lg pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section Title */}
                <div className="text-center mb-16 md:mb-24">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
                        How We Turn Your Idea
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">
                            Into a Live Product
                        </span>
                    </h2>
                </div>

                {/* Desktop View */}
                <div className="hidden lg:block relative pl-12">
                    {/* Flow Line */}
                    <FlowLine activeState={activeDesktopState} />

                    {/* States */}
                    {intelligenceStates.map((state, idx) => (
                        <div key={state.id} data-state-index={idx}>
                            <DesktopStateItem
                                state={state}
                                isActive={activeDesktopState === state.id}
                            />
                        </div>
                    ))}
                </div>

                {/* Mobile View */}
                <MobileSwipeContainer
                    activeIndex={mobileActiveIndex}
                    setActiveIndex={handleMobileIndexChange}
                />

                {/* Ending Statement */}
                <div className="text-center mt-16 md:mt-24 pt-12 border-t border-white/5">
                    <p className="text-xl md:text-2xl lg:text-3xl font-light text-white/80 tracking-wide mb-2">
                        Discovery to deployment.
                    </p>
                    <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                        Built to last, built to grow.
                    </p>

                    {/* Optional CTA */}
                    <div className="mt-10">
                        <Link
                            href="/contact"
                            className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-gray-400 hover:text-white border border-white/10 hover:border-white/20 rounded-full transition-all duration-300 hover:bg-white/5"
                        >
                            Start Your Project
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
