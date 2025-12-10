import Image from 'next/image';

export function MissionSection() {
  return (
    <section id="mission" className="text-white relative scroll-mt-20">
      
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
          <Image
            src="/mission.png"
            alt="Our Mission"
            width={800}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
