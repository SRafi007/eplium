'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SectionWrapperProps {
    children: React.ReactNode;
    delay?: number;
    threshold?: number;
    className?: string;
}

export default function SectionWrapper({
    children,
    delay = 0,
    threshold = 0.15,
    className = '',
}: SectionWrapperProps) {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Add delay before triggering animation
                    setTimeout(() => {
                        setIsVisible(true);
                    }, delay);
                    // Once visible, stop observing
                    observer.disconnect();
                }
            },
            { threshold }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [delay, threshold]);

    return (
        <div
            ref={sectionRef}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.8s cubic-bezier(0.25, 0.1, 0.25, 1), transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)',
                willChange: 'opacity, transform',
            }}
        >
            {children}
        </div>
    );
}
