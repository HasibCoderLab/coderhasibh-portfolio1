"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring } from "motion/react";

export function ScrollProgress() {
  const pathname = usePathname();
  const progress = useMotionValue(0);
  const scaleX = useSpring(progress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  });
  const [state, setState] = useState({ path: pathname, visible: false });

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = Math.min(1, Math.max(0, window.scrollY / Math.max(max, 1)));
      progress.set(value);
      setState({ path: pathname, visible: window.scrollY > 0.5 });
    };

    // Run on the next frame so the bar resets after the new route has painted
    // and never leaves a stale segment from the previous page at the top.
    const frameId = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname, progress]);

  const visible = state.path === pathname && state.visible;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[55] h-0.5 origin-left bg-accent transition-opacity duration-200 motion-reduce:hidden md:left-[var(--sidebar-width)]"
    />
  );
}
