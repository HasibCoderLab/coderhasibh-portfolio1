import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import {
  getServiceChips,
  getServiceProjects,
  services,
} from "@/lib/services-data";
import { getProjectUrl } from "@/lib/projects-data";

export default function ServicesPage() {
  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <PageHeader
              eyebrow="Services"
              title="What I can build for you"
              description="Each service below is shown in work I have already built. No pricing and no promises beyond the projects on this site."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {services.map((service, index) => {
              const projects = getServiceProjects(service);
              const chips = getServiceChips(service);

              return (
                <Reveal key={service.id} delay={index * 0.05}>
                  <section className="flex h-full flex-col rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6">
                    <h2 className="text-lg font-semibold text-zinc-100">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm">
                      {projects.map((project) => (
                        <li key={project.slug}>
                          <Link
                            href={getProjectUrl(project)}
                            className="group inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-accent"
                          >
                            {project.title}
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-accent"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {chips.map((chip) => (
                        <li
                          key={chip}
                          className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 text-[11px] text-zinc-400"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 flex max-w-3xl flex-wrap items-center gap-3 border-t border-zinc-800/60 pt-8">
              <Link href="/contact" className={buttonClass("primary")}>
                Discuss your project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/projects" className={buttonClass("secondary")}>
                See all projects
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
