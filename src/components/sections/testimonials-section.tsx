
'use client';

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Autoplay from 'embla-carousel-autoplay';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'John Doe',
    title: 'CEO, PCEA SACCO',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop',
    testimonial:
      'Centrino\'s core banking solution revolutionized our operations. It\'s robust, secure, and incredibly scalable. Their team provided exceptional support throughout the implementation process.',
  },
  {
    name: 'Jane Smith',
    title: 'Manager, Sacco Unites',
    avatar: 'https://i.pravatar.cc/150?img=47',
    testimonial:
      'The mobile banking app developed by Centrino has been a game-changer for our members. It\'s user-friendly and has significantly increased our digital engagement. Highly recommended!',
  },
  {
    name: 'Peter Jones',
    title: 'Director, MicroLend',
    avatar: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?q=80&w=150&auto=format&fit=crop',
    testimonial:
      'We expanded our reach significantly with Centrino\'s agency banking platform. It has allowed us to serve customers in remote areas that were previously inaccessible. A fantastic solution!',
  },
    {
    name: 'Maryanne Wilson',
    title: 'IT Head, CreditCo',
    avatar: 'https://i.pravatar.cc/150?img=4',
    testimonial:
      'The SMS communication platform is incredibly reliable for sending transactional alerts and marketing messages. Integration was seamless, and the analytics are very insightful.',
  },
];

export function TestimonialsSection() {
    const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3" style={{ backgroundColor: '#982461' }}/>
                <p className="font-semibold tracking-wider text-sm text-muted-foreground">
                    TESTIMONIALS
                </p>
            </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            What Our Clients Say
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Hear from our satisfied clients about how we've helped them transform their financial services.
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          className="w-full max-w-4xl mx-auto mt-12"
           onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-4">
                  <Card className="bg-muted/40 border-0">
                    <CardContent className="p-6 md:p-8 flex flex-col items-center text-center">
                      <Avatar className="w-20 h-20 mb-4">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <p className="text-lg font-medium text-foreground">
                        {testimonial.testimonial}
                      </p>
                       <div className="flex gap-1 mt-4 text-yellow-400">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                      </div>
                      <div className="mt-4">
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.title}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
