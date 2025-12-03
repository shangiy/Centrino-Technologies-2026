
import { CareerSection } from '@/components/sections/career-section';
import { ContactSection } from '@/components/sections/contact-section';
import { HeroSection } from '@/components/sections/hero-section';
import { PartnersSection } from '@/components/sections/partners-section';
import { ServicesSection } from '@/components/sections/services-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <CareerSection />
      <PartnersSection />
      <ContactSection />
    </>
  );
}
