"use client";

import { motion } from "motion/react";
import { Code2, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { personal } from "@/lib/constants";

const sections = [
  {
    title: "Who I Am",
    content: personal.about[0],
    icon: Code2,
    color: "violet",
  },
  {
    title: "What I Build",
    content: personal.about[1],
    icon: Sparkles,
    color: "blue",
    highlights: [
      "Full stack applications with modern frameworks",
      "Scalable and performant web experiences",
      "AI powered solutions and integrations",
    ],
  },
  {
    title: "Beyond Code",
    content: personal.about[2],
    icon: BookOpen,
    color: "emerald",
    highlights: [
      "Continuous learning and skill development",
      "Creative problem solving approaches",
      "Exploring emerging technologies",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="px-6 pt-24 pb-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            About Me
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
            {personal.name}
          </h1>
          <p className="mt-4 text-lg text-zinc-400">{personal.role}</p>
        </motion.div>

        <div className="mt-16 space-y-16">
          {sections.map(({ title, content, icon: Icon, color, highlights }, i) => (
            <motion.section
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6 md:p-8 transition-all hover:border-zinc-700/50">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-${color}-500/10`}>
                  <Icon className={`h-6 w-6 text-${color}-400`} />
                </div>
                <h2 className="text-2xl font-bold text-zinc-100">{title}</h2>
                <p className="mt-4 leading-relaxed text-zinc-400">{content}</p>
                {highlights && (
                  <ul className="mt-6 space-y-3">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                        <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-${color}-400`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.section>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.98]"
          >
            View My Work
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/50 px-6 py-3 text-sm font-semibold text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
