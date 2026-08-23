"use client";

import { motion } from "motion/react";
import { Briefcase, Rocket, Code2, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import { experienceData, techCategories } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Briefcase,
  Rocket,
  Code2,
  Award,
};

const colorMap: Record<string, string> = {
  blue: "from-blue-500/20 to-blue-600/10 border-blue-500/20",
  purple: "from-purple-500/20 to-purple-600/10 border-purple-500/20",
  emerald: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/20",
  amber: "from-amber-500/20 to-amber-600/10 border-amber-500/20",
};

const dotColorMap: Record<string, string> = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
};

const textColorMap: Record<string, string> = {
  blue: "text-blue-400",
  purple: "text-purple-400",
  emerald: "text-emerald-400",
  amber: "text-amber-400",
};

export default function ExperiencePage() {
  return (
    <div className="px-6 pt-24 pb-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            Career Timeline
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
            Experience
          </h1>
          <p className="mt-4 text-lg text-zinc-400">
            My journey in software development
          </p>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-zinc-800" />

          <div className="space-y-12">
            {experienceData.map((exp, i) => {
              const Icon = iconMap[Object.keys(iconMap)[i] || "Code2"];
              return (
                <motion.div
                  key={exp.period}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-12"
                >
                  <div className={`absolute left-[14px] top-1 h-5 w-5 rounded-full border-4 border-zinc-950 ${dotColorMap[exp.color]}`} />

                  <div className={`rounded-2xl border bg-gradient-to-b ${colorMap[exp.color]} p-6 transition-all hover:shadow-xl`}>
                    <div className="mb-3 flex items-center gap-3">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-${exp.color}-500/10`}>
                        <Icon className={`h-4 w-4 ${textColorMap[exp.color]}`} />
                      </div>
                      <span className="text-sm font-mono text-zinc-500">{exp.period}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-zinc-100">{exp.title}</h3>
                    <p className="mt-1 text-sm text-zinc-500">{exp.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{exp.description}</p>

                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-zinc-300">
                          <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${dotColorMap[exp.color]}`} />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-zinc-800/50 px-2.5 py-1 text-xs text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-2xl font-bold text-zinc-100 sm:text-3xl mb-8">
            Technical Focus
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {techCategories.map(({ name, items, color }) => (
              <div
                key={name}
                className="rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6"
              >
                <h3 className={`text-sm font-semibold ${textColorMap[color]} mb-4 uppercase tracking-wider`}>
                  {name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-zinc-800/50 px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-700/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            See what I&apos;ve built
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
