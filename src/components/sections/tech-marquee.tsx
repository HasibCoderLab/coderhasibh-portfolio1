import { skills } from "@/lib/constants";

const items = Array.from(
  new Set([
    ...skills.frontend,
    ...skills.backend,
    ...skills.tools,
    ...skills.ai,
  ])
);

export function TechMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-zinc-800/50 bg-zinc-950/40 py-4">
      <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {items.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-6 px-6 text-sm font-medium tracking-tight text-zinc-500 transition-colors hover:text-zinc-200"
                >
                  <span className="h-1 w-1 rounded-full bg-violet-400/70" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
