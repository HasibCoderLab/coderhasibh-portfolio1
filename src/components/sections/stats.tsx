"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { careerStartYear, skills, tools } from "@/lib/constants";
import { getAllProjects } from "@/lib/projects-data";
import { Container } from "@/components/ui/container";

const techCount = new Set([
  ...skills.frontend,
  ...skills.backend,
  ...skills.tools,
  ...skills.ai,
  ...tools.map((tool) => tool.name),
]).size;

const stats = [
  { value: getAllProjects().length, suffix: "+", label: "Projects shipped" },
  // Counts calendar years inclusively: 2024, 2025, 2026 => 3 in 2026.
  {
    value: new Date().getFullYear() - careerStartYear + 1,
    suffix: "",
    label: "Years building",
  },
  { value: techCount, suffix: "", label: "Tools & technologies" },
  // DISABLED (re-enable later): only one role remains
  // { value: experienceData.length, suffix: "", label: "Roles held" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;

    let frameId = 0;
    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reduce, to]);

  // Once in view, reduced-motion users get the final number immediately instead of a count-up.
  const displayed = reduce && inView ? to : value;

  return (
    <span ref={ref}>
      {displayed}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="border-b border-zinc-800/50">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 px-4 py-8 text-center sm:py-10"
            >
              <span className="bg-gradient-to-br from-zinc-50 to-zinc-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-xs text-zinc-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
