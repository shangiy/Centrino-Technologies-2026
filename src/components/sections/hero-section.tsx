import { SplineRobot } from '@/components/spline-robot';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section id="home" className="container relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[150px]" />
      <div className="grid min-h-[calc(100vh-4rem)] items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center gap-6 md:items-start">
          <h1 className="text-center font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl md:text-left">
            Innovate. Create. Elevate.
            <br />
            <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
              Welcome to CentrinoTech.
            </span>
          </h1>
          <p className="max-w-prose text-center text-lg text-muted-foreground md:text-left">
            We combine the power of React, Tailwind CSS, and Spline to craft
            immersive and visually captivating web experiences that push the
            boundaries of digital innovation.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="#services">
                Our Services <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#contact">
                Explore more <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="relative h-[400px] w-full md:h-full">
          <SplineRobot />
        </div>
      </div>
    </section>
  );
}
