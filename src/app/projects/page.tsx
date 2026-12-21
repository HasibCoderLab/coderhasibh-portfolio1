"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCard } from "@/components/sections/project-card";
import { cn } from "@/lib/utils";
import {
  getAllProjects,
  getProjectCategories,
  projectCategories,
} from "@/lib/projects-data";

type Category = (typeof projectCategories)[number];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Category>("All");
  const projects = getAllProjects();
  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => getProjectCategories(p).includes(filter));

  return (
    <div className="page-shell">
      <Container>
        <PageHeader
          eyebrow="Portfolio"
          title="Projects"
          description="Products and tools I have built, with details on the problems and decisions behind them."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectCategories.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-zinc-100 text-zinc-950"
                    : "border border-zinc-800/60 bg-zinc-900/30 text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <ProjectCard project={project} eager={index < 2} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <p className="mt-16 text-center text-sm text-zinc-500">
            No projects in this category yet.
          </p>
        ) : null}
      </Container>
    </div>
  );
}
