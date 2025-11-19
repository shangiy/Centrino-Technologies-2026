import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { WavySeparator } from '../ui/wavy-separator';

export function CoreValuesSection() {
  const coreValuesImage = PlaceHolderImages.find((img) => img.id === '14');
  return (
    <section
      className="py-16 sm:py-24 text-primary-foreground relative pt-44"
      style={{
        background:
          'linear-gradient(to right, #4c0c30, #6d1a4a), url("/your-bg-image.png")',
        backgroundColor: '#4c0c30',
      }}
    >
      <WavySeparator />
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {coreValuesImage && (
            <div className="relative">
              <Image
                src={coreValuesImage.imageUrl}
                alt={coreValuesImage.description}
                width={600}
                height={400}
                className="rounded-lg shadow-lg w-full h-auto"
                data-ai-hint={coreValuesImage.imageHint}
              />
            </div>
          )}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight">
              Our Core Values
            </h2>
            <p className="leading-relaxed">
              These core values, represented by the acronym " ICE-SIG," define
              the ethical guidelines and behaviors that guide Centrino
              Technologies' culture and decision-making. They reflect our
              commitment to Innovation, Excellence, client-centricity,
              integrity, Seamlessness, and Global Impact, providing a clear and
              focused framework for our organization's actions and interactions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
