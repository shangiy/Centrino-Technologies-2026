import Image from 'next/image';

export function VisionSection() {
  return (
    <section id="vision" className="text-white relative scroll-mt-20">
      
      <div className="grid md:grid-cols-2">
        <div className="relative">
            <Image
              src="/vision.png"
              alt="Our Vision"
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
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
