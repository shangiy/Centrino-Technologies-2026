import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export function PartnerWithUsSection() {
  return (
    <section
      className="w-full py-12 md:py-24 lg:py-32 bg-cover bg-center"
      style={{ backgroundImage: "url('/hero-bg-pattern.png')" }}
    >
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3"
                style={{ backgroundColor: '#982461' }}
              />
              <p className="font-semibold tracking-wider text-sm text-muted-foreground">
                PARTNER WITH US
              </p>
            </div>
            <h1 className="font-bold text-4xl lg:text-5xl tracking-tight text-foreground">
              Let's build the future,
              <br />
              together.
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              We're always looking for new partners to collaborate with on
              exciting projects. If you're interested in working with us, we'd
              love to hear from you.
            </p>
            <Button
              size="lg"
              asChild
              className="rounded-md w-fit"
              style={{ backgroundColor: '#982461' }}
            >
              <Link href="#contact">Partner with Us</Link>
            </Button>
          </div>
          <Image
            src="/partner_Us.png"
            alt="Partner with us"
            width="450"
            height="450"
            className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full"
          />
        </div>
      </div>
    </section>
  );
}
