'use client';

import { useState, useRef, useEffect } from 'react';
import { Info } from 'lucide-react';

interface InfoSubtitleProps {
  content: string;
}

export default function InfoSubtitle({ content }: InfoSubtitleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close tooltip when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const showTooltip = isOpen || isHovered;

  return (
    <div
      ref={containerRef}
      className="inline-block relative align-middle ml-2 leading-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`p-1.5 rounded-full border bg-white/5 transition-all duration-300 flex items-center justify-center cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500/50 ${
          showTooltip
            ? 'text-blue-400 border-blue-500/30 bg-blue-500/10 scale-110'
            : 'text-gray-400 border-white/10 hover:text-white hover:border-white/20 hover:bg-white/10'
        }`}
        aria-label="Show page description"
      >
        <Info className="w-4 h-4 sm:w-5 h-5 transition-transform duration-300" />
      </button>

      {/* Tooltip Content */}
      <div
        className={`absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 sm:w-80 p-4 rounded-xl border bg-black/80 backdrop-blur-md border-white/10 shadow-2xl transition-all duration-300 pointer-events-auto ${
          showTooltip
            ? 'opacity-100 translate-y-0 scale-100 visible'
            : 'opacity-0 translate-y-2 scale-95 invisible pointer-events-none'
        }`}
      >
        {/* Subtle top/bottom indicator arrow */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[5px] border-4 border-transparent border-t-black/80" />

        <p className="text-sm font-light text-gray-300 leading-relaxed text-center sm:text-left">
          {content}
        </p>
      </div>
    </div>
  );
}
