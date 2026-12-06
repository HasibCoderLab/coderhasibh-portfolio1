"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export function PointerGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = glowRef.current;
    if (!glow) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let currentX = targetX;
    let currentY = targetY;
    let frameId = 0;
    let running = false;

    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

    const tick = () => {
      const deltaX = targetX - currentX;
      const deltaY = targetY - currentY;

      currentX += deltaX * 0.14;
      currentY += deltaY * 0.14;
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(deltaX) < 0.2 && Math.abs(deltaY) < 0.2) {
        running = false;
        return;
      }

      frameId = requestAnimationFrame(tick);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!running) {
        running = true;
        frameId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frameId);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        ref={glowRef}
        className="absolute -left-28 -top-28 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,124,246,0.12),rgba(232,121,249,0.04)_45%,transparent_65%)] opacity-0 will-change-transform md:opacity-100"
      />
    </div>
  );
}
