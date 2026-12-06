"use client";

import dynamic from "next/dynamic";

export const WaveCanvas = dynamic(() => import("./wave-canvas"), {
  ssr: false,
  loading: () => null,
});

export const OrbitCanvas = dynamic(() => import("./orbit-canvas"), {
  ssr: false,
  loading: () => null,
});
