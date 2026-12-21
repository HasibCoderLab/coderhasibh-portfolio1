"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { buttonClass } from "@/components/ui/button";
import { personal } from "@/lib/constants";

const HeroCanvas = dynamic(() => import("./hero-canvas"), {
  ssr: false,
  loading: () => null,
});

const EASE = [0.22, 1, 0.36, 1] as const;

const nameGradient =
  "bg-gradient-to-r from-accent-strong via-accent to-accent-strong bg-[length:200%_auto] animate-shimmer bg-clip-text text-transparent";

export function Hero({ resumeAvailable = false }: { resumeAvailable?: boolean }) {
  const reduce = useReducedMotion();

  // Keep the initial style identical between server and client; only the
  // timing changes for reduced-motion users so hydration never mismatches.
  const item = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: reduce
      ? { duration: 0, delay: 0 }
      : { duration: 0.55, delay, ease: EASE },
  });

  return (
    <section className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-22%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,108,246,0.16),transparent_65%)] blur-2xl md:right-[-6%] md:h-[720px] md:w-[720px]" />
        <div className="absolute inset-y-0 right-[-30%] w-[95%] opacity-45 md:right-[-6%] md:w-[55%] md:opacity-90">
          <HeroCanvas />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-transparent md:via-zinc-950/55" />
      </div>

      <Container className="page-shell">
        <div className="max-w-2xl">
          <motion.div {...item(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-900/40 px-3 py-1 text-xs font-medium text-zinc-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Available for work
            </span>
          </motion.div>

          <motion.h1
            {...item(0.06)}
            className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl"
          >
            <span className="sr-only">Hi, I&apos;m Mohammad Hasib Hasan</span>
            <span
              aria-hidden="true"
              className="block min-h-[3.3em] sm:min-h-[2.1em]"
            >
              <span className="text-zinc-50">{"Hi, I'm "}</span>
              <TypingAnimation
                className={`${nameGradient} leading-[1.05]`}
                cursorClassName="text-accent"
                typeSpeed={55}
                delay={250}
                showCursor
                cursorStyle="line"
                startOnView={false}
              >
                Mohammad Hasib Hasan
              </TypingAnimation>
            </span>
          </motion.h1>

          <motion.div
            {...item(0.12)}
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-zinc-400 sm:text-lg"
          >
            <span className="font-medium text-zinc-200">{personal.role}</span>
            <span className="hidden h-4 w-px bg-zinc-800 sm:block" />
            <span className="inline-flex items-center gap-1.5 text-sm text-zinc-500">
              <MapPin className="h-3.5 w-3.5" />
              {personal.location}
            </span>
          </motion.div>

          <motion.p
            {...item(0.18)}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          <motion.div {...item(0.24)} className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className={buttonClass("primary")}>
              View selected work
              <ArrowRight className="h-4 w-4" />
            </Link>
            {resumeAvailable ? (
              <a
                href={personal.resumeUrl}
                download
                className={buttonClass("secondary")}
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            ) : null}
            <Link href="/contact" className={buttonClass("ghost")}>
              Get in touch
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
