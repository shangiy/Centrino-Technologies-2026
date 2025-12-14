
import Image from 'next/image';
import { StatsSection } from '@/components/sections/stats-section';
import { PhilosophySection } from '@/components/sections/philosophy-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <header
        className="relative py-12 bg-muted/20 bg-cover bg-center"
        style={{ backgroundImage: "url('/centrino_3D.png')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative">
          <h1 className="text-5xl font-bold text-center text-white">About Us</h1>
        </div>
      </header>
      <main className="container mx-auto py-16 px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">
              Welcome To Centrino Technologies
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Centrino Technologies Ltd, with over a decade of experience in the
              financial technology landscape, stands as a beacon of
              technological innovation, offering tailored solutions to
              financial institutions. Our unwavering commitment to excellence
              has positioned us as a trusted partner for institutions seeking
              advanced and customized technology solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With a primary focus on empowering Microfinance Institutions
              (MFIs), Savings and Credit Cooperatives (SACCOs), and various
              financial institutions, Centrino Technologies has consistently
              delivered state-of-the-art products and services that redefine the
              way financial institutions operate and interact with their
              customers.
            </p>
          </div>
          <div>
            <Image
              src="/about.png"
              alt="Centrino Technologies Team"
              width={600}
              height={400}
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </main>

      <StatsSection />
      <PhilosophySection />
      <TestimonialsSection />
    </div>
  );
}
