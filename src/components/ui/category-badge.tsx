import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/lib/projects-data";

const categoryStyles: Record<ProjectCategory, string> = {
  "Client Work": "border-amber-400/40 text-amber-300",
  Education: "border-sky-400/40 text-sky-300",
  SaaS: "border-violet-400/40 text-violet-300",
  AI: "border-fuchsia-400/40 text-fuchsia-300",
  "Full Stack": "border-emerald-400/40 text-emerald-300",
};

export function CategoryBadge({
  category,
  className,
}: {
  category: ProjectCategory;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border bg-zinc-950/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] shadow-[0_4px_20px_-6px_rgba(0,0,0,0.7)] backdrop-blur",
        categoryStyles[category],
        className
      )}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      {category}
    </span>
  );
}
