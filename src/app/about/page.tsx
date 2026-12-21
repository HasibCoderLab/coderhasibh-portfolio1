import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { personal, whoamiLines, youtube } from "@/lib/constants";
import { hasResumePdf } from "@/lib/resume";
import { hasProfilePhoto } from "@/lib/profile-photo";
import { hasYouTubeLogo } from "@/lib/youtube";
import {
  getProjectBySlug,
  getProjectUrl,
  type Project,
} from "@/lib/projects-data";

const sections = [
  {
    title: "Who I am",
    content: personal.about[0],
    showProjects: false,
  },
  {
    title: "What I build",
    content: personal.about[1],
    showProjects: true,
  },
  {
    title: "How I work",
    content: personal.about[2],
    showProjects: false,
  },
];

const recentProjects = ["ur-shop-bd", "english-hunt-lms", "moneyflow"]
  .map((slug) => getProjectBySlug(slug))
  .filter((project): project is Project => project !== null);

export default function AboutPage() {
  const resumeAvailable = hasResumePdf();
  const profilePhotoAvailable = hasProfilePhoto();
  const youtubeAvailable = youtube.url.length > 0 && hasYouTubeLogo();
  const initials = personal.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <PageHeader
              eyebrow="About"
              title={personal.name}
              description={personal.role}
            >
              <span className="inline-flex items-center gap-1.5 text-sm text-zinc-400">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {personal.location}
              </span>
            </PageHeader>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
            <Reveal className="mx-auto w-full max-w-[220px] lg:mx-0 lg:max-w-none">
              <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40">
                {profilePhotoAvailable ? (
                  <Image
                    src="/images/hasib-professional.jpg"
                    alt={`${personal.name}, wearing a dark suit jacket and a white shirt against a white background`}
                    width={864}
                    height={1152}
                    loading="eager"
                    sizes="220px"
                    className="h-auto w-full object-cover"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${personal.name} — initials placeholder`}
                    className="flex aspect-[3/4] items-center justify-center bg-zinc-900/60 font-mono text-3xl font-semibold tracking-[0.2em] text-zinc-400"
                  >
                    {initials}
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 font-mono text-xs sm:text-[13px]">
                <div className="relative flex h-9 items-center justify-center border-b border-zinc-800/70 bg-zinc-800/25 px-3">
                  <div
                    className="absolute left-3 flex items-center gap-1.5"
                    aria-hidden="true"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="text-[10px] font-medium tracking-wide text-zinc-400">
                    hasib@portfolio: ~
                  </span>
                </div>
                <dl className="space-y-2.5 p-4 sm:p-5">
                  {whoamiLines.map((line, index) => (
                    <div
                      key={line.label}
                      className="grid grid-cols-[5.75rem_minmax(0,1fr)] gap-x-3"
                    >
                      <dt className="whitespace-nowrap text-zinc-400">
                        <span className="text-accent" aria-hidden="true">
                          $
                        </span>{" "}
                        {line.label}
                      </dt>
                      <dd className="text-pretty text-zinc-200">
                        {line.value}
                        {index === whoamiLines.length - 1 ? (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-[1em] w-[0.55em] animate-blink-cursor bg-accent align-middle motion-reduce:animate-none"
                          />
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 max-w-3xl space-y-12">
            {sections.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.05}>
                <section className="border-t border-zinc-800/60 pt-8">
                  <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
                    {section.content}
                  </p>
                  {section.showProjects ? (
                    <ul className="mt-6 divide-y divide-zinc-800/60 border-y border-zinc-800/60">
                      {recentProjects.map((project) => (
                        <li key={project.slug}>
                          <Link
                            href={getProjectUrl(project)}
                            className="group flex items-start justify-between gap-4 py-4"
                          >
                            <span className="min-w-0">
                              <span className="block text-sm font-medium text-zinc-100 transition-colors group-hover:text-accent sm:text-base">
                                {project.title}
                              </span>
                              <span className="mt-1 block max-w-2xl text-pretty text-sm leading-relaxed text-zinc-400">
                                {project.description}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-accent"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>

          {youtubeAvailable ? (
            <Reveal delay={0.1}>
              <section className="mt-14 max-w-3xl border-t border-zinc-800/60 pt-8">
                <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                  Beyond code
                </h2>
                <a
                  href={youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${youtube.name} on YouTube`}
                  className="group mt-5 flex items-center gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4 transition-colors hover:border-zinc-700"
                >
                  <Image
                    src={youtube.logo}
                    alt={`${youtube.name} YouTube channel logo`}
                    width={1254}
                    height={1254}
                    sizes="56px"
                    className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-zinc-100 transition-colors group-hover:text-accent">
                      {youtube.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-zinc-400">
                      {youtube.handle} · YouTube
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </section>
            </Reveal>
          ) : null}

          <Reveal delay={0.1}>
            <div className="mt-14 flex max-w-3xl flex-wrap gap-3 border-t border-zinc-800/60 pt-8">
              <Link href="/projects" className={buttonClass("primary")}>
                View my work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className={buttonClass("secondary")}>
                Get in touch
              </Link>
              {resumeAvailable ? (
                <a
                  href={personal.resumeUrl}
                  download
                  className={buttonClass("ghost")}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
