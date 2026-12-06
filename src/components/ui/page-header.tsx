import { cn } from "@/lib/utils";
import { AnimatedWords } from "@/components/ui/animated-words";

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-violet-300/80">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
        <AnimatedWords text={title} />
      </h1>
      {description ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-8">{children}</div> : null}
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="max-w-xl">
        {eyebrow ? (
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          <AnimatedWords text={title} />
        </h2>
        {description ? (
          <p className="mt-2 text-pretty text-sm leading-relaxed text-zinc-400 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
