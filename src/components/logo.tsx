import type { FC } from 'react';

export const Logo: FC = () => {
  return (
    <div className="flex items-center justify-center -rotate-12 transform-gpu">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary">
        <div className="absolute h-full w-full animate-spin-slow rounded-full border-2 border-dashed border-accent" />
        <span className="font-headline text-xl font-bold text-primary-foreground">
          CT
        </span>
      </div>
    </div>
  );
};
