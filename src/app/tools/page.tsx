"use client";

import { motion } from "motion/react";
import { Code2 } from "lucide-react";
import {
  SiGit,
  SiGithub,
  SiClaude,
  SiCursor,
  SiFigma,
  SiDocker,
  SiPostman,
  SiVercel,
  SiNotion,
  SiLinear,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiCplusplus,
  SiLinux,
  SiPnpm,
  SiNpm,
  SiWebstorm,
} from "react-icons/si";
import { tools } from "@/lib/constants";

function VsCodeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .325 8.74L3.899 12 .325 15.26a1 1 0 0 0 .002 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
    </svg>
  );
}

function OpenAiIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997z" />
    </svg>
  );
}

const iconMap: Record<string, { Icon: React.ElementType; color: string }> = {
  React: { Icon: SiReact, color: "#61DAFB" },
  NextJs: { Icon: SiNextdotjs, color: "#e6edf3" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  Node: { Icon: SiNodedotjs, color: "#5FA04E" },
  Express: { Icon: SiExpress, color: "#e6edf3" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Mongoose: { Icon: SiMongoose, color: "#cc4b4b" },
  Tailwind: { Icon: SiTailwindcss, color: "#06B6D4" },
  Cpp: { Icon: SiCplusplus, color: "#00599C" },
  Linux: { Icon: SiLinux, color: "#FCC624" },
  Pnpm: { Icon: SiPnpm, color: "#F9AD00" },
  Npm: { Icon: SiNpm, color: "#CB3837" },
  WebStorm: { Icon: SiWebstorm, color: "#e6edf3" },
  Code2: { Icon: VsCodeIcon, color: "#007ACC" },
  GitBranch: { Icon: SiGit, color: "#F05032" },
  Github: { Icon: SiGithub, color: "#e6edf3" },
  Bot: { Icon: OpenAiIcon, color: "#10A37F" },
  Brain: { Icon: SiClaude, color: "#D97757" },
  Pen: { Icon: SiCursor, color: "#e6edf3" },
  Figma: { Icon: SiFigma, color: "#F24E1E" },
  Container: { Icon: SiDocker, color: "#2496ED" },
  Network: { Icon: SiPostman, color: "#FF6C37" },
  Cloud: { Icon: SiVercel, color: "#e6edf3" },
  Kanban: { Icon: SiLinear, color: "#7C8CF8" },
  FileText: { Icon: SiNotion, color: "#e6edf3" },
};

const colorMap: Record<string, string> = {
  Frontend: "from-cyan-500/10 to-cyan-600/5 border-cyan-500/10",
  Backend: "from-green-500/10 to-green-600/5 border-green-500/10",
  Language: "from-yellow-500/10 to-yellow-600/5 border-yellow-500/10",
  OS: "from-violet-500/10 to-violet-600/5 border-violet-500/10",
  "Package Manager": "from-rose-500/10 to-rose-600/5 border-rose-500/10",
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
  Frontend: "text-cyan-400",
  Backend: "text-green-400",
  Language: "text-yellow-300",
  OS: "text-violet-400",
  "Package Manager": "text-rose-400",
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
            const entry = iconMap[tool.icon] || { Icon: Code2, color: "#a1a1aa" };
            const { Icon, color } = entry;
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
                    <Icon className="h-6 w-6" style={{ color }} />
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
