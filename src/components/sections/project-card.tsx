import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjectCategories, type Project } from "@/lib/projects-data";
import { CategoryBadge } from "@/components/ui/category-badge";

export function ProjectCard({
  project,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-900/20 transition-all duration-300 hover:border-zinc-700/70 hover:bg-zinc-900/40"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-zinc-800/60 bg-gradient-to-br from-zinc-900 to-zinc-950">
        {project.image ? (
          <>
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-transparent to-zinc-950/25"
            />
          </>
        ) : (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(to_right,#52525b_1px,transparent_1px),linear-gradient(to_bottom,#52525b_1px,transparent_1px)] [background-size:32px_32px]"
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/10 blur-2xl"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center text-6xl font-semibold text-zinc-100/[0.06]"
            >
              {project.title.charAt(0)}
            </span>
          </>
        )}
        <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-1.5">
          {getProjectCategories(project).map((category) => (
            <CategoryBadge key={category} category={category} />
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold text-zinc-100 transition-colors group-hover:text-white sm:text-lg">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-[11px] text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 ? (
            <span className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-[11px] text-zinc-500">
              +{project.techStack.length - 3}
            </span>
          ) : null}
        </div>

        <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors group-hover:text-zinc-200">
          View project
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
