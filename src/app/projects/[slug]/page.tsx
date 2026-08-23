"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Github, CheckCircle2, Lightbulb, AlertTriangle } from "lucide-react";
import { getProjectBySlug } from "@/lib/projects-data";

export default function ProjectDetailPage() {
  const params = useParams();
  const project = getProjectBySlug(params.slug as string);

  if (!project) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zinc-100">Project not found</h1>
          <p className="mt-2 text-zinc-500">The project you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/projects"
            className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 pt-24 pb-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="rounded-md bg-violet-500/10 px-3 py-1 text-sm font-medium text-violet-400">
              {project.category}
            </span>
            <span className="rounded-full px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
              {project.status}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-zinc-400 max-w-3xl">
            {project.detailedDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-800 px-3 py-1 text-sm font-medium text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.visit && (
              <a
                href={project.links.visit}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-900 transition-all hover:bg-zinc-200 hover:shadow-lg active:scale-[0.98]"
              >
                <ArrowUpRight className="h-4 w-4" />
                Live Demo
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-300 transition-all hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-100"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            )}
          </div>
        </motion.div>

        <div className="mt-12 mb-16 aspect-video w-full rounded-2xl border border-zinc-800/50 bg-zinc-900/30 flex items-center justify-center overflow-hidden">
          <div className="text-center">
            <div className="text-6xl font-bold text-zinc-800/50 select-none">
              {project.title.charAt(0)}
            </div>
            <p className="mt-2 text-sm text-zinc-600">Project preview</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <h2 className="text-xl font-bold text-zinc-100">Features</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-4"
                  >
                    <div className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" />
                    <span className="text-sm text-zinc-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-6">
                <AlertTriangle className="h-5 w-5 text-amber-400" />
                <h2 className="text-xl font-bold text-zinc-100">Challenges</h2>
              </div>
              <ul className="space-y-3">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-3 rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-4"
                  >
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
                    <span className="text-sm text-zinc-400">{challenge}</span>
                  </li>
                ))}
              </ul>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-6">
                <Lightbulb className="h-5 w-5 text-violet-400" />
                <h2 className="text-xl font-bold text-zinc-100">Learning Outcomes</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.learningOutcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex items-center gap-3 rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-4"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/10 text-xs font-medium text-violet-400">
                      {project.learningOutcomes.indexOf(outcome) + 1}
                    </span>
                    <span className="text-sm text-zinc-400">{outcome}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6"
            >
              <h3 className="text-sm font-semibold text-zinc-100 mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-zinc-800/50 px-3 py-1.5 text-sm font-medium text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
