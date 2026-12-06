import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Home } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { OrbitCanvas } from "@/components/sections/three-backgrounds";
import { navItems, personal } from "@/lib/constants";

export const metadata: Metadata = {
  title: "404 – Page not found",
  description: "The page you are looking for doesn't exist or has moved.",
  openGraph: {
    title: "404 – Page not found",
    description: "The page you are looking for doesn't exist or has moved.",
  },
};

export default function NotFound() {
  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div>
              <Reveal>
                <div className="relative select-none">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-6 -top-10 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl"
                  />
                  <span
                    aria-hidden="true"
                    className="relative block bg-gradient-to-br from-zinc-100/25 via-violet-300/20 to-fuchsia-300/10 bg-clip-text text-[6.5rem] font-bold leading-none tracking-tighter text-transparent sm:text-[9rem]"
                  >
                    404
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-violet-300/80">
                  Error 404
                </p>
                <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                  This page doesn&apos;t exist.
                </h1>
                <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-zinc-400">
                  The link may be broken or the page may have moved. Let&apos;s get
                  you back to something useful.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/" className={buttonClass("primary")}>
                    <Home className="h-4 w-4" />
                    Back home
                  </Link>
                  <Link href="/projects" className={buttonClass("secondary")}>
                    View projects
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`mailto:${personal.email}`}
                    className={buttonClass("ghost")}
                  >
                    Email me
                  </a>
                </div>
              </Reveal>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto h-56 w-56 sm:h-64 sm:w-64 lg:h-72 lg:w-72"
            >
              <div className="absolute inset-8 rounded-full bg-violet-500/10 blur-3xl" />
              <OrbitCanvas />
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-16 border-t border-zinc-800/60 pt-8">
              <div className="flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-zinc-500" />
                <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                  Try one of these
                </h2>
              </div>
              <nav aria-label="Suggested pages" className="mt-4">
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {navItems
                    .filter((item) => item.href !== "/")
                    .map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between rounded-lg border border-zinc-800/60 bg-zinc-900/20 px-4 py-3 text-sm text-zinc-400 transition-colors hover:border-zinc-700/70 hover:bg-zinc-900/40 hover:text-zinc-100"
                        >
                          {item.label}
                          <ArrowRight className="h-4 w-4 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-300" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
