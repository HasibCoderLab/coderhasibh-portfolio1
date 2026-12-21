import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import {
  careerStartYear,
  experienceData,
  techCategories,
} from "@/lib/constants";

const yearIcons: Record<number, LucideIcon> = {
  2026: Briefcase,
  2025: TrendingUp,
  2024: BookOpen,
};

const currentYear = Math.max(...experienceData.map((entry) => entry.year));

export default function ExperiencePage() {
  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <PageHeader
              eyebrow="Experience"
              title="My journey"
              description={`My journey since ${careerStartYear}.`}
            />
          </Reveal>

          <div className="mt-14 space-y-10">
            {experienceData.map((entry, index) => {
              const Icon = yearIcons[entry.year] ?? Briefcase;

              return (
                <Reveal key={entry.year} delay={index * 0.04}>
                  <section className="relative border-l border-zinc-800/70 pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border-2 border-zinc-950 bg-accent"
                    />
                    <h2 className="font-mono text-sm font-medium tracking-wide text-accent">
                      {entry.year}
                    </h2>

                    <div className="mt-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-zinc-100">
                            {entry.title}
                          </h3>
                          <p className="text-sm text-zinc-400">
                            {entry.subtitle} · {entry.period}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
                        {entry.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {entry.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm text-zinc-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {entry.tech.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 text-[11px] text-zinc-400"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {entry.year === currentYear ? (
                        <div className="mt-6">
                          <Link
                            href="/projects"
                            className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-accent"
                          >
                            View selected work
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  </section>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.05}>
            <section className="mt-20">
              <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                Technical focus
              </h2>
              <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-800/40 sm:grid-cols-2">
                {techCategories.map((category) => (
                  <div
                    key={category.name}
                    className="bg-zinc-950/60 p-6"
                  >
                    <h3 className="flex items-center gap-2 text-sm font-medium text-zinc-100">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                      {category.name}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-sm text-zinc-400"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
