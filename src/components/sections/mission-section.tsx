import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { WavySeparator } from '../ui/wavy-separator';

export function MissionSection() {
  const missionImage = PlaceHolderImages.find((img) => img.id === '16');

  return (
    <section className="text-white relative pt-24">
      <WavySeparator />
      <div className="grid md:grid-cols-2">
        <div
          className="flex flex-col justify-center p-12"
          style={{
            background:
              'linear-gradient(to right, #4c0c30, #6d1a4a), url("/your-bg-image.png")',
            backgroundColor: '#4c0c30',
          }}
        >
          <h2 className="text-4xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg">
            To empower organisations to thrive through innovative fintech
            solutions that simplify complex needs, enable seamless integration,
            and foster excellence.
          </p>
        </div>
        <div className="relative">
          {missionImage && (
            <Image
              src={missionImage.imageUrl}
              alt={missionImage.description}
              width={800}
              height={600}
              className="w-full h-full object-cover"
              data-ai-hint={missionImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
