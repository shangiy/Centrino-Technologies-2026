import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Logo } from './logo';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="w-full bg-primary">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Link href="#home" className="flex items-center space-x-2">
              <div className="scale-75">
                <Logo />
              </div>
              <span className="text-xl font-bold text-primary-foreground font-headline">
                Centrino Technologies 2026
              </span>
            </Link>
            <p className="max-w-xs text-center text-sm text-primary-foreground/70 md:text-left">
              Crafting immersive and visually captivating web experiences.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="#"
                aria-label="Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5 text-primary-foreground/70 hover:text-primary-foreground" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="#"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5 text-primary-foreground/70 hover:text-primary-foreground" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="#"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5 text-primary-foreground/70 hover:text-primary-foreground" />
              </a>
            </Button>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/10 pt-4 text-center text-sm text-primary-foreground/50">
          <p>
            &copy; {new Date().getFullYear()} Centrino Technologies. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
