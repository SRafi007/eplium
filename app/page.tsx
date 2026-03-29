import Hero from '@/components/Hero';
import ChatbotDemo from '@/components/ChatbotDemo';
import BusinessSolutions from '@/components/BusinessSolutions';
import CTASection from '@/components/CTASection';
import SectionWrapper from '@/components/SectionWrapper';

export default function HomePage() {
  return (
    <div className="w-full bg-[#0a0a0a]">

      {/* Hero Section */}
      <section className="section-snap-container">
        <Hero />
      </section>

      {/* Services Showcase */}
      <section className="section-snap-container">
        <SectionWrapper delay={0}>
          <ChatbotDemo />
        </SectionWrapper>
      </section>


      {/* Business Solutions */}
      <section className="section-snap-container">
        <SectionWrapper delay={100}>
          <BusinessSolutions />
        </SectionWrapper>
      </section>

      {/* CTA Section */}
      <section className="section-snap-container">
        <SectionWrapper delay={50}>
          <CTASection />
        </SectionWrapper>
      </section>

    </div>
  );
}
