import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { WavySeparator } from '../ui/wavy-separator';

export function PhilosophySection() {
  return (
    <section className="bg-background text-foreground py-16 sm:py-24 relative pt-44">
      <WavySeparator />
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p
              className="font-semibold uppercase tracking-wider"
              style={{ color: '#982461' }}
            >
              Philosophy
            </p>
            <h2 className="text-4xl font-bold tracking-tight">
              Technologies leverages over a decade of expertise
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              To provide cutting-edge technology solutions that empower
              Microfinance Institutions, SACCOs, and other financial
              institutions. We strive to elevate operational efficiency,
              enhance the customer experience, and foster overall growth by
              delivering innovative, scalable, and client-centric solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our journey has been marked by continuous learning, adaptability,
              and a relentless pursuit of excellence. This wealth of
              experience positions us as industry leaders, uniquely equipped to
              address the diverse and evolving needs of financial institutions
              in today's dynamic environment.
            </p>
            <Button
              asChild
              variant="outline"
              className="rounded-md border-2 text-lg"
              style={{
                borderColor: '#982461',
                color: '#982461',
                padding: '1.25rem 2rem',
              }}
            >
              <Link href="#services">BROWSE SERVICES</Link>
            </Button>
          </div>
          <div className="relative">
            <Image
              src="/philosophy.png"
              alt="Our Philosophy"
              width={600}
              height={400}
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
