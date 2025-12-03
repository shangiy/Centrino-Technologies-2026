
import Image from 'next/image';

const partners = [
  { name: 'Applied Principles', logo: '/APC-logo.png' },
  { name: 'Safaricom', logo: '/Safaricom-logo.png' },
  { name: 'Pycs', logo: '/PYCS-logo.png' },
  { name: 'Comztech', logo: '/comztech-logo.png' },
];

export function PartnersSection() {
  return (
    <section id="partners" className="py-24 sm:py-32 bg-muted/30">
      <div className="container text-center">
        <div className="flex items-center justify-center gap-2">
          <div className="h-2 w-2" style={{ backgroundColor: '#962562' }} />
          <h2
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#962562' }}
          >
            Our Partners
          </h2>
          <div className="h-2 w-2" style={{ backgroundColor: '#962562' }} />
        </div>
        <h3 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl mt-2">
          Meet our Partners
        </h3>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex justify-center items-center p-4 bg-white rounded-lg shadow-md h-32"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={150}
                height={60}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
