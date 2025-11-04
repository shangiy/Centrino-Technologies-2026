"use client";

import React, { Suspense } from 'react';

const Spline = React.lazy(() => import('@splinetool/react-spline'));


export function SplineRobot() {
  return (
    <div className="h-full w-full">
      <Suspense fallback={<div className="h-full w-full animate-pulse bg-muted rounded-lg" />}>
        <Spline scene="https://prod.spline.design/LP6ZDmLRVw05aGl0/scene.splinecode" />
      </Suspense>
    </div>
  );
}
