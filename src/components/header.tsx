import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import Image from 'next/image';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#career', label: 'Career' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b bg-cover bg-center"
      style={{ backgroundImage: "url('/header_Bg.png')" }}
    >
      <div className="container flex h-20 items-center">
        <Link href="#home" className="mr-6 flex items-center space-x-2">
          <Image
            src="/logo.png"
            alt="centrino technologies ltd"
            width={160}
            height={160}
          />
        </Link>
        <nav className="hidden flex-1 items-center justify-center space-x-6 text-base font-medium md:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="text-black transition-colors hover:text-[#982461]"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 pt-8">
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    className="rounded-lg px-3 py-2 text-lg font-medium transition-colors hover:bg-muted"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <Button asChild className="hidden rounded-full md:flex" style={{ backgroundColor: '#982461' }}>
            <Link href="#contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
