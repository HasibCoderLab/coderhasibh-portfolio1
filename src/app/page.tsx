"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Download, ExternalLink, Code2, Database, Cpu, Sparkles } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { personal, skills } from "@/lib/constants";
import { getAllProjects } from "@/lib/projects-data";

export default function HomePage() {
  const featuredProjects = getAllProjects().slice(0, 4);

  const seededLevel = (index: number) => {
    let t = (index + 1) * 2654435761;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) % 5;
  };

  return (
    <div className="relative">
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#8b5cf6" />

      <section className="relative px-6 pt-24 pb-20 md:px-12 md:pt-32 md:pb-28">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for collaborations
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05]"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
              Mohammad Hasib Hasan
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-xl text-zinc-400 sm:text-2xl"
          >
            Full Stack Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-200 hover:shadow-lg hover:shadow-zinc-100/10 active:scale-[0.98]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={personal.resumeUrl}
              download
              className="group inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/50 px-6 py-3 text-sm font-semibold text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100 active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/50 px-6 py-3 text-sm font-semibold text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100 active:scale-[0.98]"
            >
              Contact Me
              <ExternalLink className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-zinc-800/50 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-zinc-100 sm:text-3xl">
              Featured Projects
            </h2>
            <p className="mt-2 text-zinc-500">Some of the things I&apos;ve built</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block h-full rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6 transition-all duration-300 hover:border-zinc-700/50 hover:bg-zinc-800/30 hover:shadow-xl hover:shadow-zinc-950/50"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <span className="rounded-md bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-400">
                      {project.category}
                    </span>
                    <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-500">
                      {project.tags[0]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-zinc-50 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-[11px] text-zinc-500">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              View all projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-zinc-800/50 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-zinc-100 sm:text-3xl">
              Technical Skills
            </h2>
            <p className="mt-2 text-zinc-500">Technologies I work with daily</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Frontend", items: skills.frontend, icon: Code2, color: "violet" },
              { title: "Backend", items: skills.backend, icon: Database, color: "blue" },
              { title: "Dev Tools", items: skills.tools, icon: Cpu, color: "emerald" },
              { title: "AI", items: skills.ai, icon: Sparkles, color: "fuchsia" },
            ].map(({ title, items, icon: Icon, color }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-5 transition-all hover:border-zinc-700/50 hover:bg-zinc-800/30"
              >
                <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-${color}-500/10`}>
                  <Icon className={`h-5 w-5 text-${color}-400`} />
                </div>
                <h3 className="text-sm font-semibold text-zinc-100 mb-3">{title}</h3>
                <ul className="space-y-1.5">
                  {items.map((item) => (
                    <li key={item} className="text-sm text-zinc-500 flex items-center gap-2">
                      <span className={`h-1 w-1 rounded-full bg-${color}-400`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-800/50 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-2xl font-bold text-zinc-100 sm:text-3xl">
              GitHub Activity
            </h2>
            <p className="mt-2 text-zinc-500">My contribution graph</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6 md:p-8"
          >
            <div className="flex items-center justify-center">
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 35 }).map((_, week) => (
                  <div key={week} className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((_, day) => {
                      const level = seededLevel(week * 7 + day);
                      return (
                        <div
                          key={day}
                          className={`h-2.5 w-2.5 rounded-[3px] transition-colors ${
                            level === 0
                              ? "bg-zinc-800/50"
                              : level === 1
                                ? "bg-emerald-900/40"
                                : level === 2
                                  ? "bg-emerald-700/50"
                                  : level === 3
                                    ? "bg-emerald-600/60"
                                    : "bg-emerald-500/70"
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-1 text-xs text-zinc-600">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  className={`h-3 w-3 rounded-[3px] ${
                    level === 0
                      ? "bg-zinc-800/50"
                      : level === 1
                        ? "bg-emerald-900/40"
                        : level === 2
                          ? "bg-emerald-700/50"
                          : level === 3
                            ? "bg-emerald-600/60"
                            : "bg-emerald-500/70"
                  }`}
                />
              ))}
              <span>More</span>
            </div>

            <div className="mt-6 text-center">
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                View full GitHub profile
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-zinc-800/50 px-6 py-8 md:px-12">
        <div className="mx-auto max-w-5xl flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-zinc-600" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Mohammad Hasib Hasan
          </p>
          <p className="text-sm text-zinc-600">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
