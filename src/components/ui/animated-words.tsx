"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = (delay: number, reduce: boolean) => ({
  hidden: {},
  visible: {
    transition: reduce
      ? { duration: 0 }
      : { staggerChildren: 0.045, delayChildren: delay },
  },
});

const word = (reduce: boolean) => ({
  hidden: { y: "115%" },
  visible: {
    y: 0,
    transition: { duration: reduce ? 0 : 0.6, ease: EASE },
  },
});

export function AnimatedWords({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <motion.span
      className={cn("inline", className)}
      variants={container(delay, !!reduce)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {words.map((value, index) => (
        <span key={`${value}-${index}`} className="inline">
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              variants={word(!!reduce)}
            >
              {value}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </motion.span>
  );
}
