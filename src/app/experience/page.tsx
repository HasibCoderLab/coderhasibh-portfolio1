import Link from "next/link";
import { ArrowRight, Award, Briefcase, Code2, Rocket } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { experienceData, techCategories } from "@/lib/constants";
import { cn } from "@/lib/utils";

const icons = [Briefcase, Rocket, Code2, Award];

const cardThemes: Record<
  string,
  { card: string; dot: string; text: string; icon: string; chip: string; glow: string }
> = {
  blue: {
    card: "border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-zinc-900/50 to-zinc-950",
    dot: "bg-blue-400",
    text: "text-blue-300",
    icon: "bg-blue-500/10 text-blue-300",
    chip: "border-blue-500/20 bg-blue-500/5 text-blue-200/90",
    glow: "bg-blue-500/20",
  },
  purple: {
    card: "border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-500/10 via-zinc-900/50 to-zinc-950",
    dot: "bg-fuchsia-400",
    text: "text-fuchsia-300",
    icon: "bg-fuchsia-500/10 text-fuchsia-300",
    chip: "border-fuchsia-500/20 bg-fuchsia-500/5 text-fuchsia-200/90",
    glow: "bg-fuchsia-500/20",
  },
  emerald: {
    card: "border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-zinc-900/50 to-zinc-950",
    dot: "bg-emerald-400",
    text: "text-emerald-300",
    icon: "bg-emerald-500/10 text-emerald-300",
    chip: "border-emerald-500/20 bg-emerald-500/5 text-emerald-200/90",
    glow: "bg-emerald-500/20",
  },
  amber: {
    card: "border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-zinc-900/50 to-zinc-950",
    dot: "bg-amber-400",
    text: "text-amber-300",
    icon: "bg-amber-500/10 text-amber-300",
    chip: "border-amber-500/20 bg-amber-500/5 text-amber-200/90",
    glow: "bg-amber-500/20",
  },
};

const categoryStyles: Record<string, { panel: string; title: string; dot: string }> = {
  blue: {
    panel: "bg-gradient-to-br from-blue-500/5 to-zinc-950/70",
    title: "text-blue-300",
    dot: "bg-blue-400",
  },
  purple: {
    panel: "bg-gradient-to-br from-fuchsia-500/5 to-zinc-950/70",
    title: "text-fuchsia-300",
    dot: "bg-fuchsia-400",
  },
  emerald: {
    panel: "bg-gradient-to-br from-emerald-500/5 to-zinc-950/70",
    title: "text-emerald-300",
    dot: "bg-emerald-400",
  },
  amber: {
    panel: "bg-gradient-to-br from-amber-500/5 to-zinc-950/70",
    title: "text-amber-300",
    dot: "bg-amber-400",
  },
};

export default function ExperiencePage() {
  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <PageHeader
              eyebrow="Experience"
              title="Where I've worked"
              description="A timeline of roles and the work I focused on at each stage."
            />
          </Reveal>

          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-zinc-700 via-zinc-800 to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute left-[4px] top-2 h-2 w-2 animate-timeline-travel rounded-full bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.85)]"
            />

            <div className="space-y-8">
              {experienceData.map((item, index) => {
                const theme = cardThemes[item.color] ?? cardThemes.blue;
                const Icon = icons[index % icons.length];

                return (
                  <Reveal key={`${item.period}-${item.title}`} delay={index * 0.05}>
                    <div className="relative pl-10">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 top-5 h-3.5 w-3.5 rounded-full border-2 border-zinc-950",
                          theme.dot
                        )}
                      />

                      <div
                        className={cn(
                          "group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/40",
                          theme.card
                        )}
                      >
                        <div
                          aria-hidden="true"
                          className={cn(
                            "pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-50 blur-3xl transition-opacity duration-300 group-hover:opacity-90",
                            theme.glow
                          )}
                        />

                        <div className="relative">
                          <div className="flex flex-wrap items-center gap-3">
                            <span
                              className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-xl border border-white/5",
                                theme.icon
                              )}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400">
                              {item.period}
                            </span>
                          </div>

                          <h2 className="mt-4 text-lg font-semibold text-zinc-100 sm:text-xl">
                            {item.title}
                          </h2>
                          <p className={cn("mt-0.5 text-sm font-medium", theme.text)}>
                            {item.subtitle}
                          </p>

                          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                            {item.description}
                          </p>

                          <ul className="mt-4 space-y-2">
                            {item.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-3 text-sm text-zinc-300/90"
                              >
                                <span
                                  className={cn(
                                    "mt-2 h-1.5 w-1.5 shrink-0 rounded-full opacity-80",
                                    theme.dot
                                  )}
                                />
                                {highlight}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {item.tech.map((tech) => (
                              <span
                                key={tech}
                                className={cn(
                                  "rounded-md border px-2 py-0.5 text-[11px]",
                                  theme.chip
                                )}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={0.05}>
            <section className="mt-20">
              <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                Technical focus
              </h2>
              <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-800/40 sm:grid-cols-2">
                {techCategories.map((category) => {
                  const style = categoryStyles[category.color] ?? categoryStyles.blue;

                  return (
                    <div key={category.name} className={cn("p-6", style.panel)}>
                      <h3 className="flex items-center gap-2 text-sm font-medium">
                        <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
                        <span className={style.title}>{category.name}</span>
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {category.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-white/5 bg-zinc-900/60 px-2.5 py-1 text-sm text-zinc-400"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <div className="mt-12">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
              >
                See what I&apos;ve built
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
