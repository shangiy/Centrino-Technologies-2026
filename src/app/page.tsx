import { AboutSection } from '@/components/sections/about-section';
import { CareerSection } from '@/components/sections/career-section';
import { ContactSection } from '@/components/sections/contact-section';
import { HeroSection } from '@/components/sections/hero-section';
import { ServicesSection } from '@/components/sections/services-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CareerSection />
      <ContactSection />
    </>
  );
}
