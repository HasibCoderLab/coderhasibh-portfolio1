import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  width = "wide",
}: {
  children: React.ReactNode;
  className?: string;
  width?: "narrow" | "default" | "wide";
}) {
  const maxWidth =
    width === "narrow"
      ? "max-w-3xl"
      : width === "default"
        ? "max-w-5xl"
        : "max-w-6xl";

  return (
    <div className={cn("mx-auto w-full px-6 md:px-10", maxWidth, className)}>
      {children}
    </div>
  );
}
