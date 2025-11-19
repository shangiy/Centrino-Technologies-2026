import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { WavySeparator } from '../ui/wavy-separator';

export function VisionSection() {
  const visionImage = PlaceHolderImages.find((img) => img.id === '15');
  return (
    <section className="text-white relative pt-24">
      <WavySeparator />
      <div className="grid md:grid-cols-2">
        <div className="relative">
          {visionImage && (
            <Image
              src={visionImage.imageUrl}
              alt={visionImage.description}
              width={800}
              height={600}
              className="w-full h-full object-cover"
              data-ai-hint={visionImage.imageHint}
            />
          )}
        </div>
        <div
          className="flex flex-col justify-center p-12"
          style={{
            background:
              'linear-gradient(to right, #982461, #4c0c30), url("/your-bg-image.png")',
            backgroundColor: '#4c0c30',
          }}
        >
          <h2 className="text-4xl font-bold mb-4">Our Vision</h2>
          <p className="text-lg">
            Simplifying complex needs through Innovative solutions that fosters
            business and community growth.
          </p>
        </div>
      </div>
    </section>
  );
}
