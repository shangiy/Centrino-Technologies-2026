
import { CoreValuesSection } from '@/components/sections/core-values-section';
import { MissionSection } from '@/components/sections/mission-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { VisionSection } from '@/components/sections/vision-section';

export default function OurValuesPage() {
  return (
    <div className="bg-background text-foreground">
      <header className="py-12 bg-muted/20">
        <h1 className="text-5xl font-bold text-center">Our Values</h1>
      </header>
      <main className="space-y-16">
        <VisionSection />
        <MissionSection />
        <CoreValuesSection />
        <TestimonialsSection />
      </main>
    </div>
  );
}
