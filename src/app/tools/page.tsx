import { BrainCircuit, Code2, Database } from "lucide-react";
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
  SiRedux,
  SiFramer,
  SiPostgresql,
  SiOpenapiinitiative,
  SiGraphql,
  SiGooglegemini,
  SiLangchain,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { tools } from "@/lib/constants";
import { cn } from "@/lib/utils";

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
  Postgres: { Icon: SiPostgresql, color: "#4169E1" },
  Api: { Icon: SiOpenapiinitiative, color: "#6BA539" },
  Graphql: { Icon: SiGraphql, color: "#E10098" },
  Tailwind: { Icon: SiTailwindcss, color: "#06B6D4" },
  Redux: { Icon: SiRedux, color: "#764ABC" },
  Framer: { Icon: SiFramer, color: "#0055FF" },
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
  Gemini: { Icon: SiGooglegemini, color: "#8E75B2" },
  Langchain: { Icon: SiLangchain, color: "#2DD4BF" },
  Vector: { Icon: Database, color: "#A78BFA" },
  Agent: { Icon: BrainCircuit, color: "#C084FC" },
  Pen: { Icon: SiCursor, color: "#e6edf3" },
  Figma: { Icon: SiFigma, color: "#F24E1E" },
  Container: { Icon: SiDocker, color: "#2496ED" },
  Network: { Icon: SiPostman, color: "#FF6C37" },
  Cloud: { Icon: SiVercel, color: "#e6edf3" },
  Aws: { Icon: FaAws, color: "#FF9900" },
  Kanban: { Icon: SiLinear, color: "#7C8CF8" },
  FileText: { Icon: SiNotion, color: "#e6edf3" },
};

const categoryThemes: Record<string, { card: string; label: string }> = {
  Frontend: {
    card: "border-cyan-500/15 from-cyan-500/10 to-cyan-600/5 hover:border-cyan-400/40 hover:shadow-cyan-500/10",
    label: "text-cyan-400",
  },
  Language: {
    card: "border-yellow-500/15 from-yellow-500/10 to-yellow-600/5 hover:border-yellow-400/40 hover:shadow-yellow-500/10",
    label: "text-yellow-400",
  },
  Backend: {
    card: "border-emerald-500/15 from-emerald-500/10 to-emerald-600/5 hover:border-emerald-400/40 hover:shadow-emerald-500/10",
    label: "text-emerald-400",
  },
  OS: {
    card: "border-amber-500/15 from-amber-500/10 to-amber-600/5 hover:border-amber-400/40 hover:shadow-amber-500/10",
    label: "text-amber-400",
  },
  "Package Manager": {
    card: "border-red-500/15 from-red-500/10 to-red-600/5 hover:border-red-400/40 hover:shadow-red-500/10",
    label: "text-red-400",
  },
  Editor: {
    card: "border-blue-500/15 from-blue-500/10 to-blue-600/5 hover:border-blue-400/40 hover:shadow-blue-500/10",
    label: "text-blue-400",
  },
  "Version Control": {
    card: "border-orange-500/15 from-orange-500/10 to-orange-600/5 hover:border-orange-400/40 hover:shadow-orange-500/10",
    label: "text-orange-400",
  },
  Platform: {
    card: "border-violet-500/15 from-violet-500/10 to-violet-600/5 hover:border-violet-400/40 hover:shadow-violet-500/10",
    label: "text-violet-400",
  },
  "AI Assistant": {
    card: "border-fuchsia-500/15 from-fuchsia-500/10 to-fuchsia-600/5 hover:border-fuchsia-400/40 hover:shadow-fuchsia-500/10",
    label: "text-fuchsia-400",
  },
  Design: {
    card: "border-pink-500/15 from-pink-500/10 to-pink-600/5 hover:border-pink-400/40 hover:shadow-pink-500/10",
    label: "text-pink-400",
  },
  Container: {
    card: "border-sky-500/15 from-sky-500/10 to-sky-600/5 hover:border-sky-400/40 hover:shadow-sky-500/10",
    label: "text-sky-400",
  },
  "API Testing": {
    card: "border-orange-500/15 from-orange-500/10 to-orange-600/5 hover:border-orange-400/40 hover:shadow-orange-500/10",
    label: "text-orange-400",
  },
  Deployment: {
    card: "border-indigo-500/15 from-indigo-500/10 to-indigo-600/5 hover:border-indigo-400/40 hover:shadow-indigo-500/10",
    label: "text-indigo-400",
  },
  "Project Mgmt": {
    card: "border-purple-500/15 from-purple-500/10 to-purple-600/5 hover:border-purple-400/40 hover:shadow-purple-500/10",
    label: "text-purple-400",
  },
  Documentation: {
    card: "border-slate-500/15 from-slate-500/10 to-slate-600/5 hover:border-slate-400/40 hover:shadow-slate-500/10",
    label: "text-slate-300",
  },
};

const defaultTheme = {
  card: "border-zinc-800/60 from-zinc-900/30 to-zinc-950 hover:border-zinc-700/70 hover:shadow-black/20",
  label: "text-zinc-500",
};

export default function ToolsPage() {
  return (
    <div className="page-shell">
      <Container>
        <PageHeader
          eyebrow="Toolkit"
          title="Tools & technologies"
          description="The editors, languages, and platforms I reach for while building and shipping software."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, index) => {
            const { Icon, color } = iconMap[tool.icon] ?? {
              Icon: Code2,
              color: "#a1a1aa",
            };
            const theme = categoryThemes[tool.category] ?? defaultTheme;
            return (
              <Reveal key={tool.name} delay={index * 0.015}>
                <div
                  className={cn(
                    "group flex items-center gap-4 rounded-xl border bg-gradient-to-br p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg",
                    theme.card
                  )}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-110"
                    style={{
                      backgroundColor: `${color}1a`,
                      borderColor: `${color}33`,
                    }}
                  >
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-zinc-100">
                      {tool.name}
                    </h3>
                    <p className={cn("text-xs", theme.label)}>{tool.category}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
