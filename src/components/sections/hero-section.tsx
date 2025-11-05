"use client";

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

export function HeroSection() {
  const robotImage = PlaceHolderImages.find((img) => img.id === '2');

  return (
    <section id="home" className="container relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[150px]" />
      <div className="grid min-h-[calc(100vh-4rem)] items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center gap-6 md:items-start">
          <h1 className="text-center font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl md:text-left">
            <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
              Smarter Tech Solutions for Financial Institutions.
            </span>
          </h1>
          <p className="max-w-prose text-center text-lg text-muted-foreground md:text-left">
            We empower financial institutions with innovative software
            solutions to simplify complex needs, enhance customer experiences,
            and drive growth.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" variant="outline" asChild>
              <Link href="#contact">
                Explore more <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="relative h-[400px] w-full md:h-full">
          {robotImage && (
            <Image
              src={robotImage.imageUrl}
              alt={robotImage.description}
              fill
              className="object-contain"
              data-ai-hint={robotImage.imageHint}
            />
          )}
          <div className="absolute bottom-4 right-4">
            <Button size="lg" asChild className="rounded-full">
              <Link href="#services">
                Our services <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
