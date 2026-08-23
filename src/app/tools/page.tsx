"use client";

import { motion } from "motion/react";
import {
  Code2,
  GitBranch,
  Github,
  Bot,
  Brain,
  Pen,
  Figma,
  Container,
  Network,
  Cloud,
  Kanban,
  FileText,
} from "lucide-react";
import { tools } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  GitBranch,
  Github,
  Bot,
  Brain,
  Pen,
  Figma,
  Container,
  Network,
  Cloud,
  Kanban,
  FileText,
};

const colorMap: Record<string, string> = {
  Editor: "from-blue-500/10 to-blue-600/5 border-blue-500/10",
  "Version Control": "from-orange-500/10 to-orange-600/5 border-orange-500/10",
  Platform: "from-gray-500/10 to-gray-600/5 border-gray-500/10",
  "AI Assistant": "from-emerald-500/10 to-emerald-600/5 border-emerald-500/10",
  Design: "from-pink-500/10 to-pink-600/5 border-pink-500/10",
  Container: "from-sky-500/10 to-sky-600/5 border-sky-500/10",
  "API Testing": "from-orange-500/10 to-orange-600/5 border-orange-500/10",
  Deployment: "from-indigo-500/10 to-indigo-600/5 border-indigo-500/10",
  "Project Mgmt": "from-violet-500/10 to-violet-600/5 border-violet-500/10",
  Documentation: "from-yellow-500/10 to-yellow-600/5 border-yellow-500/10",
};

const categoryColors: Record<string, string> = {
  Editor: "text-blue-400",
  "Version Control": "text-orange-400",
  Platform: "text-gray-400",
  "AI Assistant": "text-emerald-400",
  Design: "text-pink-400",
  Container: "text-sky-400",
  "API Testing": "text-orange-400",
  Deployment: "text-indigo-400",
  "Project Mgmt": "text-violet-400",
  Documentation: "text-yellow-400",
};

export default function ToolsPage() {
  return (
    <div className="px-6 pt-24 pb-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            Developer Toolkit
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
            Tools & Technologies
          </h1>
          <p className="mt-4 text-lg text-zinc-400">
            The tools I use daily to build and ship software
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {tools.map((tool, i) => {
            const Icon = iconMap[tool.icon] || Code2;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className={`group rounded-xl border bg-gradient-to-b ${colorMap[tool.category] || "from-zinc-800/30 to-zinc-900/30 border-zinc-800/30"} p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-800/50 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-zinc-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-zinc-100 truncate group-hover:text-zinc-50 transition-colors">
                      {tool.name}
                    </h3>
                    <p className={`text-xs ${categoryColors[tool.category] || "text-zinc-500"}`}>
                      {tool.category}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
