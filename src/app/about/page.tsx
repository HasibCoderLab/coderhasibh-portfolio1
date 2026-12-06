import Link from "next/link";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { personal } from "@/lib/constants";

const sections = [
  {
    title: "Who I am",
    content: personal.about[0],
  },
  {
    title: "What I build",
    content: personal.about[1],
    highlights: [
      "Full stack applications with modern frameworks",
      "Scalable, performant web experiences",
      "AI powered features and integrations",
    ],
  },
  {
    title: "Beyond code",
    content: personal.about[2],
    highlights: [
      "Continuous learning and skill development",
      "Creative, pragmatic problem solving",
      "Exploring emerging technologies",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <PageHeader
              eyebrow="About"
              title={personal.name}
              description={personal.role}
            >
              <span className="inline-flex items-center gap-1.5 text-sm text-zinc-500">
                <MapPin className="h-3.5 w-3.5" />
                {personal.location}
              </span>
            </PageHeader>
          </Reveal>

          <div className="mt-14 space-y-14">
            {sections.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.05}>
                <section className="border-t border-zinc-800/60 pt-8">
                  <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
                    {section.content}
                  </p>
                  {section.highlights ? (
                    <ul className="mt-6 space-y-2.5">
                      {section.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-zinc-400"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-wrap gap-3 border-t border-zinc-800/60 pt-8">
              <Link href="/projects" className={buttonClass("primary")}>
                View my work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className={buttonClass("secondary")}>
                Get in touch
              </Link>
              <a
                href={personal.resumeUrl}
                download
                className={buttonClass("ghost")}
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
