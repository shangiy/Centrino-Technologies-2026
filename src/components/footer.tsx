import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Clock,
  Phone,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

// Custom X/Twitter icon as an inline SVG to match the user's image
const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1200 1227"
    fill="none"
    {...props}
  >
    <path
      d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6904H306.615L611.412 515.685L658.88 583.579L1055.08 1150.31H892.476L569.165 687.854V687.828Z"
      fill="currentColor"
    />
  </svg>
);

const socialLinks = [
  {
    icon: Facebook,
    href: 'https://www.facebook.com/CentrinoTechKE/',
    label: 'Facebook',
  },
  { icon: XIcon, href: 'https://x.com/CentrinoTechKE', label: 'X' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  {
    icon: Linkedin,
    href: 'https://ke.linkedin.com/company/centrino-technologies-limited',
    label: 'LinkedIn',
  },
];

const usefulLinks = [
  { href: '/about', label: 'About Us' },
  { href: '#', label: 'Our Mission' },
  { href: '#', label: 'Our Projects' },
  { href: '#contact', label: 'Contact Us' },
];

const legalLinks = [
  { href: '#', label: 'FAQs' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms of Service' },
];

const contactDetails = [
  {
    icon: MapPin,
    title: 'Location',
    lines: ['Mitsumi Business Park,', '65 Muthithi Rd Westlands', '35229 - 00100'],
  },
  {
    icon: Clock,
    title: 'Opening Hours',
    lines: ['Mon-Friday 8.30am - 5.30pm', 'Saturday 8.30am - 1pm'],
  },
  {
    icon: Phone,
    title: 'Quick Call',
    lines: ['info@centrino.co.ke', '+254 20 2587637'],
  },
];

export function Footer() {
  return (
    <footer
      className="w-full text-primary-foreground relative pt-20"
      style={{ backgroundColor: '#4c0c30' }}
    >
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 100"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block w-full h-[100px]"
        >
          <path
            d="M0,50 C288,150 576,-50 864,50 C1152,150 1440,-50 1440,50 L1440,100 L0,100 Z"
            className="fill-accent"
          ></path>
          <path
            d="M0,50 C288,150 576,-50 864,50 C1152,150 1440,-50 1440,50"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
          ></path>
        </svg>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Us */}
          <div className="space-y-4 lg:col-span-2 pr-8">
            <h3 className="text-xl font-bold">About Us</h3>
            <p className="text-sm text-primary-foreground/80 max-w-md">
              Centrino Technologies leverages over a decade of expertise to
              provide cutting-edge technology solutions that empower
              Microfinance Institutions, SACCOs, and other financial
              institutions.
            </p>
            <div className="flex space-x-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Button
                  key={label}
                  variant="ghost"
                  size="icon"
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-full"
                  asChild
                >
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="h-5 w-5 text-primary-foreground" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div className="space-y-4 border-l border-primary-foreground/20 pl-8">
            <h3 className="text-xl font-bold">Useful Links</h3>
            <ul className="space-y-2">
              {usefulLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="space-y-4 border-l border-primary-foreground/20 pl-8">
            <h3 className="text-xl font-bold">Support & Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {contactDetails.map(({ icon: Icon, title, lines }) => (
              <div
                key={title}
                className="flex flex-col items-center md:flex-row gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="bg-primary-foreground/10 rounded-full p-3">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold">{title}</h4>
                  <div className="text-sm text-primary-foreground/80">
                    {lines.map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ backgroundColor: 'rgba(76, 12, 48, 0.8)' }}>
        <div className="container mx-auto px-4 py-4 text-center text-sm text-primary-foreground/60">
          <p>
            &copy; {new Date().getFullYear()} Centrino Technologies. All rights
            reserved. | Site by{' '}
            <a
              href="http://wanjikuportfolio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              wanjikuportfolio.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
