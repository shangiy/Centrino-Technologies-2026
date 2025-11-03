"use client";

import React, { Suspense } from 'react';

const Spline = React.lazy(() => import('@splinetool/react-spline'));

export function SplineRobot() {
  return (
    <div className="h-full w-full">
      <Suspense fallback={<div className="h-full w-full animate-pulse bg-muted rounded-lg" />}>
        <Spline scene="https://prod.spline.design/IQ6d7Lg1CjGl72A4/scene.splinecode" />
      </Suspense>
    </div>
  );
}
