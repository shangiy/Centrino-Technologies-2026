"use client";

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const SplineScene = dynamic(
  () => import('@/components/spline-scene').then((mod) => mod.SplineScene),
  {
    ssr: false,
  }
);


export function HeroSection() {
  return (
    <section id="home" className="container relative overflow-hidden pt-24 pb-20">
      
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[150px]" />
      <div className="grid min-h-[calc(100vh-4rem)] items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center gap-6 md:items-start md:pl-12">
          <h1 className="text-center font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl md:text-left">
            Smarter Tech Solutions
            <br />
            <span className="text-primary">for Financial Institutions.</span>
          </h1>
          <p className="max-w-prose text-center text-lg text-muted-foreground md:text-left">
            We empower financial institutions with innovative software
            solutions to simplify complex needs, enhance customer experiences,
            and drive growth.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" variant="outline" asChild className="rounded-full">
              <Link href="#contact">
                Explore more <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="relative h-[400px] w-full md:h-full">
          <SplineScene />
          <div className="absolute bottom-4 right-4">
            <Button
              size="lg"
              asChild
              className="rounded-full"
              style={{ backgroundColor: '#982461' }}
            >
              <Link href="#services">
                Our services <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 200"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block w-full h-[200px]"
        >
          <path
            d="M0,80 C150,20 250,150 480,80 S750,-20 960,80 S1250,180 1440,80 L1440,200 L0,200 Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
}
