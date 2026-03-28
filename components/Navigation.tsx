'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Careers', href: '/careers' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      // Check if scrolled past hero (approx 90vh)
      setIsPastHero(window.scrollY > window.innerHeight * 0.85);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${isScrolled ? 'w-[95%] max-w-6xl' : 'w-[95%] max-w-7xl'
          }`}
      >
        <nav
          className={`backdrop-blur-xl border transition-all duration-300 ${isScrolled
            ? 'bg-black/40 border-white/20 shadow-2xl rounded-full'
            : 'bg-black/20 border-white/10 rounded-full'
            }`}
        >
          <div className="flex items-center justify-between px-6 md:px-8 h-16 md:h-18">
            {/* Logo with Creative Animation */}
            <Link
              href="/"
              className="relative group flex items-center gap-2"
              aria-label="Eplium Home"
            >
              {/* Logo mark — orbiting dot accent */}
              <div className="relative w-7 h-7 flex items-center justify-center">
                <div className="absolute w-full h-full animate-[spin_8s_linear_infinite]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full blur-[2px] opacity-80" />
                </div>
                <div className="absolute w-[130%] h-[130%] animate-[spin_12s_linear_infinite_reverse]">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-500 rounded-full blur-[2px] opacity-60" />
                </div>
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              {/* Wordmark */}
              <span className="text-lg font-black tracking-tight text-white group-hover:opacity-90 transition-opacity duration-200">
                Ep<span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">lium</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              ))}
            </div>

            {/* CTA Button (Desktop) */}
            <div className="hidden md:flex items-center gap-4">
              {/* Enterprise Trust Signal */}
              <div className="relative group">
                <span className="flex items-center gap-1.5 text-xs text-gray-400 font-medium cursor-default">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Available for projects
                </span>
                {/* Tooltip */}
                <div className="absolute top-full right-0 mt-2 px-3 py-2 bg-black/90 border border-white/10 rounded-lg text-[10px] text-gray-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  Web • App • Software • Marketing
                </div>
              </div>
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105"
              >
                <span className="relative z-10">Let's Talk</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-white hover:text-blue-400 transition-colors duration-200"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-md z-40 md:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={closeMobileMenu}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-72 bg-neutral-900 border-l border-white/10 z-50 md:hidden transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <span className="text-lg font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Menu
            </span>
            <button
              onClick={closeMobileMenu}
              className="p-2 text-white hover:text-blue-400 transition-colors duration-200"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Links */}
          <nav className="flex-1 overflow-y-auto p-6">
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu CTA */}
          <div className="p-6 border-t border-white/10">
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="block w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-200"
            >
              Let's Talk
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA (Context-Aware) */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300 ${isMobileMenuOpen ? 'translate-y-full' : 'translate-y-0'
          }`}
      >
        <div className="bg-black/90 backdrop-blur-md border-t border-white/10 px-4 py-3 safe-area-pb">
          <Link
            href={isPastHero ? '/portfolio' : '/contact'}
            className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-full"
          >
            {isPastHero ? 'View Our Work' : 'Start Your Project'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
}