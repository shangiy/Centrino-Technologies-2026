import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === '1');

  return (
    <section id="about" className="container py-24 sm:py-32 scroll-mt-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            About Centrino Technologies
          </h2>
          <p className="text-muted-foreground">
            Founded in 2026, Centrino Technologies was born from a vision to
            merge cutting-edge technology with creative design. We are a passionate
            team of developers, designers, and strategists dedicated to building
            the next generation of web applications.
          </p>
          <p className="text-muted-foreground">
            Our philosophy is simple: innovate constantly, prioritize user
            experience, and deliver excellence. We believe that the best digital
            products are not just functional but also beautiful and intuitive.
            From interactive 3D models to seamless user interfaces, we strive to
            create digital art that performs.
          </p>
        </div>
        {aboutImage && (
          <div className="overflow-hidden rounded-xl shadow-2xl">
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={800}
              height={600}
              data-ai-hint={aboutImage.imageHint}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        )}
      </div>
    </section>
  );
}
