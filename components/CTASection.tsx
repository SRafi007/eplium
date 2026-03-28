'use client';

import React from 'react';
import Link from 'next/link';
import { Rocket, ArrowRight } from 'lucide-react';

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '100%', label: 'On-Time Delivery' },
  { value: '98%', label: 'Client Retention' },
  { value: '3x', label: 'Average ROI' },
];

export default function CTASection() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container-custom relative z-10 px-4">
        {/* Stats Row */}
        <div className="mb-16 md:mb-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative text-center p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-500"
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-500" />

                <div className="relative">
                  <div className="text-4xl sm:text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent mb-2 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center mb-16 md:mb-24">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="mx-4 w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* CTA Content */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 md:mb-8 tracking-tight leading-[1.1]">
            Ready to Build{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-x">
              Something Great?
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed px-4">
            Tell us what you want to build. We&apos;ll scope it, design it, and ship it —
            with a team that treats your project like it&apos;s their own.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-bold text-base md:text-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 inline-flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              Get a Free Consultation
              <Rocket className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </Link>
            <Link
              href="/portfolio"
              className="group w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-full font-bold text-base md:text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              View Our Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* Trust indicator */}
          <p className="mt-8 text-sm text-gray-500">
            No commitment required • Response within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}