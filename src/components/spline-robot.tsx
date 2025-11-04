"use client";

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
});


export function SplineRobot() {
  return (
    <div className="h-full w-full">
      <Suspense fallback={<div className="h-full w-full animate-pulse bg-muted rounded-lg" />}>
        <Spline scene="https://prod.spline.design/LP6ZDmLRVw05aGl0/scene.splinecode" />
      </Suspense>
    </div>
  );
}
