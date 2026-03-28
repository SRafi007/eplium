import Hero from '@/components/Hero';
import ChatbotDemo from '@/components/ChatbotDemo';
import ThreePillars from '@/components/ThreePillars';
import BusinessSolutions from '@/components/BusinessSolutions';
import CTASection from '@/components/CTASection';
import SectionWrapper from '@/components/SectionWrapper';

export default function HomePage() {
  return (
    <main className="h-screen w-full overflow-y-scroll snap-y-mandatory scroll-smooth bg-[#0a0a0a]">

      {/* Hero Section */}
      <section className="snap-start section-snap-container">
        <Hero />
      </section>

      {/* Services Showcase */}
      <section className="snap-start section-snap-container">
        <SectionWrapper delay={0}>
          <ChatbotDemo />
        </SectionWrapper>
      </section>

      {/* Three Pillars */}
      <section className="snap-start section-snap-container">
        <SectionWrapper delay={50}>
          <ThreePillars />
        </SectionWrapper>
      </section>

      {/* Business Solutions */}
      <section className="snap-start section-snap-container">
        <SectionWrapper delay={100}>
          <BusinessSolutions />
        </SectionWrapper>
      </section>

      {/* CTA Section */}
      <section className="snap-start section-snap-container">
        <SectionWrapper delay={50}>
          <CTASection />
        </SectionWrapper>
      </section>

    </main>
  );
}