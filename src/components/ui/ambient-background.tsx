"use client";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,108,246,0.06),transparent_55%)]" />

      {/* Subtle aurora. Motion is reduced by the prefers-reduced-motion rule in globals.css. */}
      <div className="absolute -right-32 -top-40 h-[32rem] w-[32rem] animate-aurora-a rounded-full bg-violet-600/[0.06] blur-[90px]" />
      <div className="absolute -bottom-44 -left-32 h-[30rem] w-[30rem] animate-aurora-b rounded-full bg-fuchsia-600/[0.04] blur-[90px]" />
      <div className="absolute right-[8%] top-[42%] h-96 w-96 animate-aurora-c rounded-full bg-cyan-500/[0.03] blur-[90px]" />

      <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#a1a1aa_1px,transparent_1px),linear-gradient(to_bottom,#a1a1aa_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,9,11,0)_0%,rgba(9,9,11,0.55)_78%,#09090b_100%)]" />
    </div>
  );
}
