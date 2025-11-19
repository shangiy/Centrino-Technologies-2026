import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { WavySeparator } from '../ui/wavy-separator';

export function CareerSection() {
  return (
    <section id="career" className="py-24 sm:py-32 scroll-mt-20 bg-secondary/30 relative pt-44">
      <WavySeparator />
      <div className="container text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          Join Our Team of Innovators
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Are you passionate about building the future of the web? We're always
          looking for talented individuals to join our mission. Explore our open
          positions and find your place at CentrinoTech.
        </p>
        <div className="mt-8">
          <Button size="lg">
            View Open Positions <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
