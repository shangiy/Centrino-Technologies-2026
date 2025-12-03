import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full pt-12 pb-0 bg-cover bg-center"
      style={{ backgroundImage: "url('/hero-bg-pattern.png')" }}
    >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 items-center gap-8 min-h-[calc(80vh)]">
          <div className="flex flex-col gap-6 items-start">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3"
                style={{ backgroundColor: '#982461' }}
              />
              <p className="font-semibold tracking-wider text-sm text-muted-foreground">
                START WORK WITH US
              </p>
            </div>
            <h1 className="font-bold text-4xl lg:text-5xl tracking-tight text-foreground">
              Your Trusted Financial
              <br />
              Technology Partner
            </h1>
            <p className="max-w-lg text-muted-foreground text-base leading-relaxed">
              Emphasize the long-term value Centrino provides with ongoing
              support, partnership, and a commitment to your success. From core
              banking systems to mobile applications, we deliver innovative and
              reliable services to drive your business forward.
            </p>
            <Button
              size="lg"
              asChild
              className="rounded-full"
              style={{ backgroundColor: '#982461' }}
            >
              <Link href="#contact">Let's Get Started</Link>
            </Button>
          </div>
          <div className="relative h-full w-full hidden md:block">
            <Image
              src="/hero-person.png"
              alt="Financial technology partner"
              width={600}
              height={800}
              className="object-contain object-bottom h-full w-auto mx-auto"
            />
          </div>
        </div>
      </div>
      <div
        className="text-white py-4 mt-8"
        style={{ backgroundColor: '#982461' }}
      >
        <div className="container mx-auto flex flex-col md:flex-row justify-center items-center gap-8 text-center">
          <p className="font-medium">Fast 24/7 Customer Service</p>
          <div className="hidden md:block h-6 w-px bg-white/50" />
          <p className="font-medium">Save time & valuable money</p>
        </div>
      </div>
    </section>
  );
}
