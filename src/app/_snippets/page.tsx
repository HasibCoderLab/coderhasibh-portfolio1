"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/utils";
import {
  getSnippetsByCategory,
} from "@/lib/snippets-data";

type Category = string;

const categories = [
  "All",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Problem Solving",
];

export default function SnippetsPage() {
  const [filter, setFilter] = useState<Category>("All");
  const snippets = getSnippetsByCategory(filter);

  return (
    <div className="page-shell">
      <Container>
        <PageHeader
          eyebrow="Code Showcase"
          title="Snippets"
          description="Useful programming snippets and practical engineering knowledge"
        />

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter snippets">
          {categories.map((category) => {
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
                    ? "bg-violet-100 text-violet-950"
                    : "border border-zinc-800/60 bg-zinc-900/30 text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {snippets.map((snippet, index) => (
              <motion.div
                key={snippet.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <a
                  href={`/snippets/${snippet.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-900/20 transition-all duration-300 hover:border-zinc-700/70 hover:bg-zinc-900/40"
                >
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="rounded-md border border-zinc-800/60 bg-zinc-900/40 px-2.5 py-1 text-xs font-medium text-zinc-400">
                        {snippet.language}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-zinc-100 transition-colors group-hover:text-white">
                      {snippet.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                      {snippet.explanation}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {snippet.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-[11px] text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors group-hover:text-zinc-200">
                      View snippet
                    </span>
                  </div>
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {snippets.length === 0 ? (
          <p className="mt-16 text-center text-sm text-zinc-500">
            No snippets in this category yet.
          </p>
        ) : null}
      </Container>
    </div>
  );
}