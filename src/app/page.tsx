import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { OrbitCanvas, WaveCanvas } from "@/components/sections/three-backgrounds";
import { ProjectCard } from "@/components/sections/project-card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/page-header";
import { buttonClass } from "@/components/ui/button";
import { personal, skills } from "@/lib/constants";
import { getAllProjects } from "@/lib/projects-data";

const capabilityGroups = [
  { title: "Frontend", items: skills.frontend },
  { title: "Backend", items: skills.backend },
  { title: "Tooling", items: skills.tools },
  { title: "AI", items: skills.ai },
];

export default function HomePage() {
  const featuredProjects = getAllProjects().slice(0, 4);

  return (
    <div>
      <Hero />

      <section className="border-t border-zinc-800/50 py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title="Featured projects"
              description="A focused selection of applications I have designed and built end to end."
              action={
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  All projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-zinc-800/50 py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Capabilities"
              title="What I work with"
              description="The stack I reach for when shipping products, from interface to infrastructure."
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-800/40 sm:grid-cols-2 lg:grid-cols-4">
              {capabilityGroups.map((group) => (
                <div key={group.title} className="bg-zinc-950/70 p-6">
                  <h3 className="text-sm font-medium text-zinc-200">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-zinc-500"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-zinc-800/50 py-20 md:py-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-zinc-800/60 bg-gradient-to-br from-zinc-900/60 via-zinc-950 to-zinc-950 px-6 py-12 sm:px-10 md:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70"
              >
                <WaveCanvas />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/10" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-8 top-1/2 hidden h-52 w-52 -translate-y-1/2 lg:block xl:right-16 xl:h-64 xl:w-64"
              >
                <OrbitCanvas />
              </div>
              <div className="relative max-w-xl">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-violet-300/80">
                  Let&apos;s build
                </p>
                <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                  Have a product in mind? I would love to hear about it.
                </h2>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-zinc-400 sm:text-base">
                  I am open to thoughtful collaborations, product work, and
                  full-time opportunities building for the web.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/contact" className={buttonClass("primary")}>
                    Start a conversation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`mailto:${personal.email}`}
                    className={buttonClass("secondary")}
                  >
                    {personal.email}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
