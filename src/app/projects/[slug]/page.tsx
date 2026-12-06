import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  getProjectCategories,
} from "@/lib/projects-data";
import { CategoryBadge } from "@/components/ui/category-badge";
import { personal } from "@/lib/constants";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: { absolute: `${project.title} | ${personal.name}` },
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          <Reveal>
            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-2">
                {getProjectCategories(project).map((category) => (
                  <CategoryBadge key={category} category={category} />
                ))}
                <span className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium capitalize text-emerald-400">
                  {project.status}
                </span>
              </div>

              <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                {project.detailedDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-zinc-800/50 px-2.5 py-1 text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.visit ? (
                  <a
                    href={project.links.visit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("primary")}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    Live demo
                  </a>
                ) : null}
                {project.links.github ? (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("secondary")}
                  >
                    <Github className="h-4 w-4" />
                    Source code
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="relative mt-10 flex aspect-[16/8] items-center justify-center overflow-hidden rounded-2xl border border-zinc-800/60 bg-gradient-to-br from-zinc-900 to-zinc-950">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover object-top"
                />
              ) : (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#52525b_1px,transparent_1px),linear-gradient(to_bottom,#52525b_1px,transparent_1px)] [background-size:40px_40px]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl"
                  />
                  <span
                    aria-hidden="true"
                    className="relative text-6xl font-semibold text-zinc-100/10"
                  >
                    {project.title.charAt(0)}
                  </span>
                </>
              )}
            </div>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_260px]">
            <div className="space-y-12">
              <Reveal>
                <section className="border-t border-zinc-800/60 pt-8">
                  <div className="mb-5 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-400">
                      Features
                    </h2>
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section className="border-t border-zinc-800/60 pt-8">
                  <div className="mb-5 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-400">
                      Challenges
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400/70" />
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section className="border-t border-zinc-800/60 pt-8">
                  <div className="mb-5 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-violet-400" />
                    <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-400">
                      Learning outcomes
                    </h2>
                  </div>
                  <ol className="space-y-3">
                    {project.learningOutcomes.map((outcome, index) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-[10px] font-medium text-zinc-400">
                          {index + 1}
                        </span>
                        {outcome}
                      </li>
                    ))}
                  </ol>
                </section>
              </Reveal>
            </div>

            <Reveal delay={0.05}>
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/20 p-6">
                  <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                    Tech stack
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-zinc-800/50 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}
