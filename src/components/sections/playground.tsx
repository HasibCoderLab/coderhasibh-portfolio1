"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { MousePointerClick } from "lucide-react";
import { cn } from "@/lib/utils";

const PlaygroundCanvas = dynamic(() => import("./playground-canvas"), {
  ssr: false,
  loading: () => null,
});

const shapes = [
  { label: "Sphere", mode: 0 },
  { label: "Torus knot", mode: 1 },
  { label: "Galaxy", mode: 2 },
  { label: "Helix", mode: 3 },
] as const;

export function Playground() {
  const [mode, setMode] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-800/60 bg-gradient-to-br from-zinc-900/60 via-zinc-950 to-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl"
      />

      <div className="relative flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10 lg:p-10">
        <div className="max-w-md">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-violet-300/80">
            Interactive
          </p>
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            A little shader playground
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-zinc-400 sm:text-base">
            Thousands of particles morph between shapes on a single GPU buffer.
            Pick a form, move your cursor to steer it, and click to send a pulse
            through the field.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {shapes.map((shape) => {
              const isActive = mode === shape.mode;
              return (
                <button
                  key={shape.mode}
                  type="button"
                  onClick={() => setMode(shape.mode)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "border-violet-400/60 bg-violet-500/15 text-violet-100"
                      : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  )}
                >
                  {shape.label}
                </button>
              );
            })}
          </div>

          <p className="mt-5 inline-flex items-center gap-2 text-xs text-zinc-500">
            <MousePointerClick className="h-3.5 w-3.5" />
            Move to tilt · click to pulse
          </p>
        </div>

        <div className="relative min-h-[260px] flex-1 self-stretch overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-950/60 sm:min-h-[320px] lg:min-h-[360px]">
          <motion.div
            className="absolute inset-0"
            animate={reduce ? undefined : { opacity: [0.75, 1, 0.75] }}
            transition={
              reduce
                ? undefined
                : { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <PlaygroundCanvas mode={mode} />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5"
          />
        </div>
      </div>
    </div>
  );
}
