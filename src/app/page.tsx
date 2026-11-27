import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/home/hero-section';
import { FeaturesSection } from '@/components/home/features-section';
import { OperationsSection } from '@/components/home/operations-section';
import { HowItWorksSection } from '@/components/home/how-it-works-section';
import { TemplatesShowcase } from '@/components/home/templates-showcase';
import { FaqSection } from '@/components/home/faq-section';
import { CtaSection } from '@/components/home/cta-section';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <OperationsSection />
        <HowItWorksSection />
        <TemplatesShowcase />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
