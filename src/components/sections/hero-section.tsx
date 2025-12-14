
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe } from 'lucide-react';
import Link from 'next/link';
import { SplineScene } from '../spline-scene';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-background py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(40%_50%_at_50%_20%,hsl(var(--primary)/0.2),transparent)]"
      />
      <div className="container pl-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <div className="mb-4 flex items-center gap-2">
              <Globe className="h-6 w-6 animate-spin-slow text-primary" />
              <p className="text-lg font-semibold tracking-wider animate-gradient-text !text-transparent bg-clip-text">
                WELCOME TO CENTRINO TECHNOLOGIES
              </p>
            </div>
            <h1 className="font-headline text-5xl font-bold tracking-tight sm:text-6xl">
              Smarter Tech Solutions for
              <br />
              <span className="animate-gradient-text">
                Financial Institutions
              </span>
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground">
              We specialize in developing smart technology for the financial sector. Our solutions are crafted to enhance operational efficiency, ensure robust security, and provide seamless digital experiences for your customers, driving your institution forward.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="outline">
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[500px] w-full flex items-center justify-center">
            <SplineScene />
            <div className="absolute bottom-4 right-4">
              <Button
                asChild
                size="lg"
                className="bg-[#982461] hover:bg-[#982461]/90"
              >
                <Link href="#services">
                  Explore Here <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
