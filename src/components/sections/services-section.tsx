
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Image from 'next/image';
import { Button } from '../ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';
import { DotButton, useDotButton } from '@/components/ui/dot-button';
import { cn } from '@/lib/utils';
import { WavySeparator } from '../ui/wavy-separator';
import { services } from '@/lib/data';

export function ServicesSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(api);

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <section
      id="services"
      className="scroll-mt-20 relative pt-24"
    >
      
      <WavySeparator />
      <div className='container pt-12 sm:pt-16 pb-12 sm:pb-16'>
      <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-2">
            <div className="h-2 w-2" style={{ backgroundColor: '#962562' }} />
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              OUR SERVICES
            </h2>
            <div className="h-2 w-2" style={{ backgroundColor: '#962562' }} />
          </div>
        <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
          We help financial institutions navigate the digital landscape with
          innovative solutions that enhance member experiences, streamline
          operations, and drive sustainable growth.
        </p>
      </div>
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find(
              (img) => img.id === (service.imageUrl || service.slug)
            );
            return (
              <CarouselItem
                key={service.title}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1 h-full">
                  <Card className="flex flex-col h-full overflow-hidden border-2 border-primary/20 hover:border-primary transition-all">
                    <CardHeader className="p-0">
                      {serviceImage && (
                        <Image
                          src={serviceImage.imageUrl}
                          alt={serviceImage.description}
                          width={600}
                          height={400}
                          className="w-full h-auto object-cover"
                          data-ai-hint={serviceImage.imageHint}
                        />

                      )}
                    </CardHeader>
                    <CardContent className="p-6 space-y-2 flex-grow">
                      <CardTitle className="font-bold text-xl">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {service.shortDescription}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                      <Button
                        className="w-full rounded-full"
                        style={{ backgroundColor: '#982461' }}
                      >
                        Learn More
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 fill-black" />
        <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 fill-black" />
        <div className="py-2 flex justify-center items-center gap-x-2 mt-4">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={cn(
                'h-2 w-2 rounded-full',
                index === selectedIndex ? 'bg-primary' : 'bg-primary/20'
              )}
            />
          ))}
        </div>
      </Carousel>
      </div>
    </section>
  );
}
