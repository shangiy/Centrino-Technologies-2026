"use client";

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const SplineRobot = dynamic(
  () =>
    import('@/components/spline-robot').then((mod) => ({
      default: mod.SplineRobot,
    })),
  {
    loading: () => <Skeleton className="h-full w-full" />,
    ssr: false,
  }
);

export function SplineRobotWrapper() {
  return <SplineRobot />;
}
