"use client";

import { useReducedMotion } from "motion/react";

export function AmbientBackground() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,108,246,0.09),transparent_55%)]" />

      <div
        className={`absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-violet-600/10 blur-[90px] ${
          reduce ? "" : "animate-aurora-a"
        }`}
      />
      <div
        className={`absolute -bottom-44 -left-32 h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/[0.07] blur-[90px] ${
          reduce ? "" : "animate-aurora-b"
        }`}
      />
      <div
        className={`absolute right-[8%] top-[42%] h-96 w-96 rounded-full bg-cyan-500/[0.05] blur-[90px] ${
          reduce ? "" : "animate-aurora-c"
        }`}
      />

      <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#a1a1aa_1px,transparent_1px),linear-gradient(to_bottom,#a1a1aa_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,9,11,0)_0%,rgba(9,9,11,0.55)_78%,#09090b_100%)]" />
    </div>
  );
}
