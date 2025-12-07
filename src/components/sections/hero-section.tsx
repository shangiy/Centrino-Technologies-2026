import { Button } from '@/components/ui/button';
import { ArrowRight, Globe } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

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
      <div className="container grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 animate-spin-slow text-primary" />
            <p className="font-semibold tracking-wider animate-gradient-text !text-transparent bg-clip-text">
              WELCOME TO CENTRINO TECHNOLOGIES
            </p>
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Smarter Tech Solutions for
            <br />
            <span className="animate-gradient-text">
              Financial Institutions
            </span>
          </h1>
          <p className="max-w-lg text-muted-foreground">
            We combine the power of React, Tailwind CSS, and modern tools to bring your
            digital visions to life. From interactive experiences to seamless user
            interfaces, we create web applications that are not just functional,
            but unforgettable.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-[500px] flex items-center justify-center">
          <Image
            src="https://picsum.photos/seed/globe/600/600"
            alt="Digital globe"
            width={500}
            height={500}
            className="rounded-full object-cover animate-spin-slow"
            data-ai-hint="digital globe"
          />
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
    </section>
  );
}
