import Link from 'next/link';
import { Github, Linkedin, Mail, Phone, Twitter } from 'lucide-react';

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
    title: 'Explore',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Portfolio', href: '/portfolio' },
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
];

const legalLinks: FooterLink[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Security', href: '/security' },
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
      <div className="container-custom py-12 md:py-14">
        <div className="grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,0.8fr)]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 mb-4 group"
              aria-label="Eplium Home"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Ep
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  lium
                </span>
              </span>
            </Link>

            <p className="text-secondary text-sm leading-6 mb-6">
              Custom web, app, and software development paired with marketing that
              helps businesses grow.
            </p>

            <div className="space-y-3 mb-6">
              <a
                href="mailto:support@eplium.com"
                className="flex items-center gap-3 text-secondary hover:text-primary text-sm transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>support@eplium.com</span>
              </a>
              <a
                href="mailto:AsyhaTara@eplium.com"
                className="flex items-center gap-3 text-secondary hover:text-primary text-sm transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>AsyhaTara@eplium.com</span>
              </a>
              <a
                href="tel:+8801325006699"
                className="flex items-center gap-3 text-secondary hover:text-primary text-sm transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>+8801325006699</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-secondary hover:text-primary-blue bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-200"
                    aria-label={social.ariaLabel}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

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
                      className="text-secondary hover:text-primary text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-secondary text-sm text-center md:text-left">
            &copy; {currentYear} Eplium. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-secondary hover:text-primary text-sm transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
