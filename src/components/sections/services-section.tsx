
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

const services = [
  {
    id: '3',
    title: 'Mobile Banking',
    description:
      '**PesaPepe Mobile Banking:** Pesapepe Mobile Banking offers multiple access points, including: \n\n**USSD:** This is a menu-driven solution accessible through our primary shared code, *879#, and a...',
  },
  {
    id: '4',
    title: 'Agency Banking',
    description:
      '**Balance Inquiry:** Empower members to conveniently check their account balances. \n\n**Mini Statement:** Provide concise summaries of recent account transactions for enhanced financial...',
  },
  {
    id: '5',
    title: 'E-Board',
    description:
      'A software solution designed to enhance the efficiency and collaboration of corporate or organizational boards. It facilitates digital document management, meeting scheduling, secure access controls, electroni...',
  },
  {
    id: '6',
    title: 'Performance Management',
    description:
      'A Performance Management System is a strategic approach to aligning individual and team performance with organizational goals. It involves setting clear and Measurable objectives. Providing...',
  },
  {
    id: '7',
    title: 'Members Portal',
    description:
      'Real-time Account Updates: Stay informed with live snapshots of account balances, recent transactions, and detailed account statements. Loan Services: Explore guaranteed loans, track loan...',
  },
  {
    id: '8',
    title: 'SMS Communication',
    description:
      '**FIKIWA SMS System**\n\n**Bulk Message Sending Capabilities:** Ability to send many SMS messages to multiple recipients at once.\n**Scheduled Messaging:** Feature allowing users to send messages at a later time.',
  },
  {
    id: '9',
    title: 'EDMS',
    description:
      'A software solution that facilitates the creation, organization, storage retrieval, and management of digital documents within an organization.',
  },
  {
    id: '10',
    title: 'Online Loan Form Submission',
    description:
      'Streamlined Onboarding: Effortlessly bring new members into the system through a simplified and efficient online onboarding process.\n\n• Digital Forms: Utilize online forms to...',
  },
  {
    id: '11',
    title: 'E-Guarantor ship',
    description:
      'Digital Guarantor Process: Facilitate the electronic submission and approval of guarantor information through an efficient and secure e-guarantorship system....',
  },
  {
    id: '12',
    title: 'ICT Consultancy',
    description:
      'ICT Consultancy offers strategic guidance to organizations in optimizing their Information and Communication Technology (ICT) landscape. This includes strategic technology planning, system...',
  },
  {
    id: '13',
    title: 'Training',
    description:
      'Hardware Sales Hardware sales involve providing a diverse range of high-quality products, including computers, servers, and peripherals. Key elements include expert advice to assist customers in making...',
  },
];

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
              (img) => img.id === service.id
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
                        {service.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                      <Button
                        className="w-full"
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
