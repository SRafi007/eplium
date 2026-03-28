import Link from 'next/link';
import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const footerSections: FooterSection[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Team', href: '/about#team' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Web Development', href: '/services#web' },
      { label: 'App Development', href: '/services#app' },
      { label: 'Custom Software', href: '/services#software' },
      { label: 'Digital Marketing', href: '/services#marketing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Case Studies', href: '/portfolio' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Security', href: '/security' },
    ],
  },
];

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/eplium',
    icon: Linkedin,
    ariaLabel: 'Follow Eplium on LinkedIn',
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/eplium',
    icon: Twitter,
    ariaLabel: 'Follow Eplium on Twitter',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/eplium',
    icon: Github,
    ariaLabel: 'Visit Eplium on GitHub',
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary border-t border-white/10">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12">
            {/* Brand Section (spans 2 columns on large screens) */}
            <div className="lg:col-span-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 mb-4 group"
                aria-label="Eplium Home"
              >
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
                </div>
                <span className="text-xl font-black tracking-tight text-white">
                  Ep<span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">lium</span>
                </span>
              </Link>
              <p className="text-secondary text-sm mb-6 max-w-xs">
                We build custom web apps, mobile apps, and software — paired with
                digital marketing that turns visitors into customers.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-secondary hover:text-primary-blue bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-110"
                      aria-label={social.ariaLabel}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Link Sections */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-primary font-semibold text-sm mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-secondary hover:text-primary text-sm transition-colors duration-200 inline-block hover:translate-x-1"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="max-w-md">
              <h3 className="text-primary font-semibold text-lg mb-2">
                Stay Updated
              </h3>
              <p className="text-secondary text-sm mb-4">
                Subscribe for insights on web development, digital marketing, and
                building products that grow.
              </p>
              <form className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tertiary" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-primary placeholder:text-tertiary focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/20 transition-all duration-200"
                    aria-label="Email address"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold text-sm hover:shadow-blue hover:scale-105 transition-all duration-200 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-secondary text-sm text-center md:text-left">
              © {currentYear} Eplium. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                href="/privacy"
                className="text-secondary hover:text-primary text-sm transition-colors duration-200"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-secondary hover:text-primary text-sm transition-colors duration-200"
              >
                Terms
              </Link>
              <Link
                href="/cookies"
                className="text-secondary hover:text-primary text-sm transition-colors duration-200"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}