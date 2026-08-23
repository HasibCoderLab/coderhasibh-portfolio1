"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Github, ExternalLink } from "lucide-react";
import { getAllProjects, projectCategories } from "@/lib/projects-data";

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const projects = getAllProjects();
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="px-6 pt-24 pb-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            Portfolio
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
            Projects
          </h1>
          <p className="mt-4 text-lg text-zinc-400">
            Products, tools, and experiments I&apos;ve built
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 flex flex-wrap gap-2"
        >
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-zinc-100 text-zinc-950"
                  : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-700/50 hover:text-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <div className="group relative h-full rounded-2xl border border-zinc-800/50 bg-zinc-900/30 overflow-hidden transition-all duration-300 hover:border-zinc-700/50 hover:bg-zinc-800/30 hover:shadow-xl hover:shadow-zinc-950/50">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-800/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-4xl font-bold text-zinc-700/50 select-none">
                        {project.title.charAt(0)}
                      </div>
                    </div>
                    <div className="absolute right-3 top-3">
                      <span className="rounded-full px-3 py-1 text-xs font-medium backdrop-blur-md bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-md bg-violet-500/10 px-2 py-0.5 text-xs font-medium text-violet-400">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="text-lg font-semibold text-zinc-100 group-hover:text-zinc-50 transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-[11px] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-zinc-800/50 pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-all hover:bg-zinc-200"
                      >
                        Details
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                      {project.links.visit && (
                        <a
                          href={project.links.visit}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-all hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-100"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Live
                        </a>
                      )}
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-all hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-100"
                        >
                          <Github className="h-3 w-3" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-center text-zinc-500"
          >
            No projects found in this category.
          </motion.p>
        )}
      </div>
    </div>
  );
}
