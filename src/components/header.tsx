"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ChevronDown, Menu } from 'lucide-react';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { label: 'Services' },
  { href: '/career', label: 'Career' },
  { label: 'Our Values' },
];

const servicesLinks = [
  'Core Banking',
  'Mobile Banking',
  'Agency Banking',
  'SMS Communication',
  'EDMS',
  'E-Board',
  'Performance Management System',
  'Members Portal',
  'Online Loan Form Submission',
  'E-Guarantor ship',
  'ICT Consultancy',
  'Training',
];

const ourValuesLinks = [
    { href: '/about#mission', label: 'Mission' },
    { href: '/about#vision', label: 'Vision' },
    { href: '/about#core-values', label: 'Core Values' },
];


function NavLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'text-foreground transition-colors hover:text-[#982461]',
        className
      )}
    >
      {label}
    </Link>
  );
}

function ServicesDropdown({ onLinkClick }: { onLinkClick?: () => void }) {
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

  return (
    <DropdownMenu open={servicesMenuOpen} onOpenChange={setServicesMenuOpen}>
      <DropdownMenuTrigger
        onMouseEnter={() => setServicesMenuOpen(true)}
        onMouseLeave={() => setServicesMenuOpen(false)}
        className="flex items-center text-foreground transition-colors hover:text-[#982461] focus:outline-none"
      >
        Services <ChevronDown className="ml-1 h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        onMouseEnter={() => setServicesMenuOpen(true)}
        onMouseLeave={() => setServicesMenuOpen(false)}
        className="w-96 rounded-xl bg-cover bg-center p-4"
        style={{ backgroundImage: "url('/header_Bg.png')" }}
      >
        <div className="grid grid-cols-2 gap-x-8 gap-y-2">
          {servicesLinks.map((service) => (
            <DropdownMenuItem
              key={service}
              asChild
              className="focus:bg-transparent"
              onClick={onLinkClick}
            >
              <Link
                href="#"
                className="text-sm text-black hover:text-[#982461] focus:bg-transparent focus:text-[#982461]"
              >
                {service}
              </Link>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function OurValuesDropdown({ onLinkClick }: { onLinkClick?: () => void }) {
    const [ourValuesMenuOpen, setOurValuesMenuOpen] = useState(false);

    return (
        <DropdownMenu open={ourValuesMenuOpen} onOpenChange={setOurValuesMenuOpen}>
            <DropdownMenuTrigger
                onMouseEnter={() => setOurValuesMenuOpen(true)}
                onMouseLeave={() => setOurValuesMenuOpen(false)}
                className="flex items-center text-foreground transition-colors hover:text-[#982461] focus:outline-none"
            >
                Our Values <ChevronDown className="ml-1 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                onMouseEnter={() => setOurValuesMenuOpen(true)}
                onMouseLeave={() => setOurValuesMenuOpen(false)}
            >
                {ourValuesLinks.map(({ href, label }) => (
                    <DropdownMenuItem key={label} asChild onClick={onLinkClick}>
                        <Link href={href} className="text-sm text-foreground hover:text-[#982461]">
                            {label}
                        </Link>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

function MobileServicesDropdown({ onLinkClick }: { onLinkClick?: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full items-center rounded-lg px-3 py-2 text-xl font-medium transition-colors hover:bg-muted focus:outline-none">
        Services <ChevronDown className="ml-1 h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-80 rounded-xl bg-cover bg-center p-4"
        style={{ backgroundImage: "url('/header_Bg.png')" }}
      >
        <div className="grid grid-cols-1 gap-y-2">
          {servicesLinks.map((service) => (
            <DropdownMenuItem
              key={service}
              asChild
              className="focus:bg-transparent"
              onClick={onLinkClick}
            >
              <Link
                href="#"
                className="text-sm text-black hover:text-[#982461] focus:bg-transparent focus:text-[#982461]"
              >
                {service}
              </Link>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileOurValuesDropdown({ onLinkClick }: { onLinkClick?: () => void }) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex w-full items-center rounded-lg px-3 py-2 text-xl font-medium transition-colors hover:bg-muted focus:outline-none">
                Our Values <ChevronDown className="ml-1 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                {ourValuesLinks.map(({ href, label }) => (
                    <DropdownMenuItem key={label} asChild onClick={onLinkClick}>
                        <Link href={href}>
                            {label}
                        </Link>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container flex h-20 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Image
            src="/logo.png"
            alt="centrino technologies ltd"
            width={160}
            height={160}
          />
        </Link>
        <nav className="hidden flex-1 items-center justify-center space-x-6 text-xl font-medium md:flex">
          {navLinks.map(({ href, label }) =>
            label === 'Services' ? (
              <ServicesDropdown key={label} />
            ) : label === 'Our Values' ? (
              <OurValuesDropdown key={label} />
            ) : href ? (
               <NavLink key={label} href={href} label={label} />
            ) : null
          )}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 pt-8">
                {navLinks.map(({ href, label }) =>
                  label === 'Services' ? (
                    <MobileServicesDropdown
                      key={label}
                      onLinkClick={() => setMobileMenuOpen(false)}
                    />
                  ) : label === 'Our Values' ? (
                    <MobileOurValuesDropdown
                        key={label}
                        onLinkClick={() => setMobileMenuOpen(false)}
                    />
                  ) : href ? (
                    <Link
                      key={label}
                      href={href}
                      className="rounded-lg px-3 py-2 text-xl font-medium transition-colors hover:bg-muted"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  ): null
                )}
              </nav>
            </SheetContent>
          </Sheet>
          <Button
            asChild
            className="hidden rounded-full md:flex"
            style={{ backgroundColor: '#982461' }}
          >
            <Link href="#contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
