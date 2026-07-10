'use client';

import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Linkedin,
  Twitter,
  Github,
} from 'lucide-react';
import {
  submitContactMessage,
  type ContactFormData,
  type ValidationError,
} from '@/services/contactService';
import type { ServiceType } from '@/lib/supabase/types';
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

const serviceTypes: ServiceType[] = [
  'AI Products',
  'Custom Development',
  'VR/AR Solutions',
  'Mobile Apps',
  'Web Development',
  'Digital Marketing',
  'Branding',
  'Consulting',
  'Other',
];

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    serviceType: undefined,
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const result = await submitContactMessage(formData);

    setIsSubmitting(false);

    if (result.success) {
      setSubmitStatus('success');
      setSubmitMessage('Thank you for contacting us! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        serviceType: undefined,
        message: '',
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setSubmitStatus('error');
      setSubmitMessage(result.error || 'Something went wrong. Please try again.');

      if (result.validationErrors) {
        const errorMap: Record<string, string> = {};
        result.validationErrors.forEach((err: ValidationError) => {
          errorMap[err.field] = err.message;
        });
        setErrors(errorMap);
      }
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">

      {/* --- Section 1: Intro (Center) --- */}
      <section className="py-24 sm:py-32 px-6 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span className="text-sm font-medium text-gray-400 tracking-wide uppercase">Contact Us</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-6 flex flex-col sm:block items-center justify-center">
          Let&apos;s Build Something <br className="hidden sm:block" />
          <span className="text-gray-400 inline-flex items-center gap-1">
            Extraordinary
            <InfoSubtitle content="Whether you&apos;re ready to start a project or just want to explore what&apos;s possible with AI." />
          </span>
        </h1>
      </section>

      <SectionDivider />

      {/* --- Main Content Grid --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto mb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">

          {/* Left Column: Form (Span 7) */}
          <div className="lg:col-span-7">
            <div className="mb-8">
              <h2 className="text-2xl font-medium mb-2">Send a Message</h2>
              <p className="text-gray-500 text-sm">Fill out the form below and we&apos;ll respond within 24 hours.</p>
            </div>

            {/* Success/Error Alert */}
            {submitStatus !== 'idle' && (
              <div className={`mb-8 p-4 rounded-lg border flex items-start gap-4 ${submitStatus === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                }`}>
                {submitStatus === 'success' ? <CheckCircle2 className="w-5 h-5 mt-0.5" /> : <AlertCircle className="w-5 h-5 mt-0.5" />}
                <div>
                  <p className="font-semibold text-sm">{submitStatus === 'success' ? 'Message Sent' : 'Submission Error'}</p>
                  <p className="text-xs opacity-80">{submitMessage}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-medium text-gray-400 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-[#111] border ${errors.name ? 'border-red-500/50' : 'border-[#333]'} rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors`}
                    placeholder="John Doe"
                    required
                  />
                  {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-medium text-gray-400 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-[#111] border ${errors.email ? 'border-red-500/50' : 'border-[#333]'} rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors`}
                    placeholder="john@company.com"
                    required
                  />
                  {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Company */}
                <div className="space-y-2">
                  <label htmlFor="company" className="text-xs font-medium text-gray-400 uppercase tracking-wider">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    placeholder="Company Name"
                  />
                </div>

                {/* Service Type */}
                <div className="space-y-2">
                  <label htmlFor="serviceType" className="text-xs font-medium text-gray-400 uppercase tracking-wider">Interest</label>
                  <div className="relative">
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType || ''}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="text-gray-500">Select...</option>
                      {serviceTypes.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                      <ArrowRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-medium text-gray-400 uppercase tracking-wider">Description</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className={`w-full bg-[#111] border ${errors.message ? 'border-red-500/50' : 'border-[#333]'} rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none`}
                  placeholder="Tell us about your project specifics..."
                  required
                />
                <div className="flex justify-between text-xs text-gray-500">
                  {errors.message && <p className="text-red-400">{errors.message}</p>}
                  <span className="ml-auto">{formData.message.length} / 5000</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Send Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Info (Span 5) */}
          <div className="lg:col-span-5 space-y-12 lg:pl-12 lg:border-l border-[#222]">

            {/* Contact Details */}
            <div className="space-y-6">
              <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest">Contact</h3>
              <div className="space-y-4">
                <a href="mailto:support@eplium.com" className="flex items-center gap-4 text-lg hover:text-blue-400 transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center group-hover:border-blue-500/50">
                    <Mail className="w-4 h-4" />
                  </div>
                  support@eplium.com
                </a>
                <a href="mailto:AsyhaTara@eplium.com" className="flex items-center gap-4 text-lg hover:text-blue-400 transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center group-hover:border-blue-500/50">
                    <Mail className="w-4 h-4" />
                  </div>
                  AsyhaTara@eplium.com
                </a>
                <a href="tel:+8801325006699" className="flex items-center gap-4 text-lg hover:text-blue-400 transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center group-hover:border-blue-500/50">
                    <Phone className="w-4 h-4" />
                  </div>
                  +8801325006699
                </a>
                <div className="flex items-center gap-4 text-lg text-gray-400">
                  <div className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  Chittagong, Bangladesh
                </div>
                <div className="flex items-center gap-4 text-lg text-gray-400">
                  <div className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  London, United Kingdom
                </div>
              </div>
            </div>

            {/* Why Us? */}
            <div className="space-y-6">
              <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest">Why Eplium?</h3>
              <ul className="space-y-3">
                {[
                  'Web, app, software & marketing in one team',
                  'Fixed-scope contracts — no surprises',
                  'Direct access to the people building your product',
                  'Post-launch support included'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-500/80" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div className="space-y-6">
              <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest">Follow Us</h3>
              <div className="flex gap-4">
                {[
                  { icon: Linkedin, href: 'https://linkedin.com/company/naxiflowai' },
                  { icon: Twitter, href: 'https://twitter.com/naxiflowai' },
                  { icon: Github, href: 'https://github.com/naxiflowai' }
                ].map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
