import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-zinc-100 text-zinc-950 hover:bg-white shadow-sm shadow-black/20",
  secondary:
    "border border-zinc-800 bg-zinc-900/40 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800/60",
  ghost: "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100",
};

export function buttonClass(
  variant: ButtonVariant = "primary",
  className?: string
) {
  return cn(base, variants[variant], className);
}
