"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

import { cn } from "@/lib/utils";

interface TypingAnimationProps {
  children?: string;
  words?: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  delay?: number;
  pauseDelay?: number;
  loop?: boolean;
  startOnView?: boolean;
  showCursor?: boolean;
  blinkCursor?: boolean;
  cursorStyle?: "line" | "block" | "underscore";
  cursorClassName?: string;
}

export function TypingAnimation({
  children,
  words,
  className,
  typeSpeed = 100,
  deleteSpeed,
  delay = 0,
  pauseDelay = 1200,
  loop = false,
  startOnView = true,
  showCursor = true,
  blinkCursor = true,
  cursorStyle = "line",
  cursorClassName,
}: TypingAnimationProps) {
  const wordsToAnimate = useMemo(
    () => words ?? (children ? [children] : []),
    [words, children]
  );
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { amount: 0.3, once: true });
  const shouldStart = startOnView ? isInView : true;

  const [displayedText, setDisplayedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pause" | "deleting">("typing");
  // Resolved after mount so the first client render matches the server HTML
  // (the server cannot know the user's motion preference).
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const deletingSpeed = deleteSpeed ?? Math.max(1, Math.round(typeSpeed / 2));
  const currentWord = wordsToAnimate[wordIndex] ?? "";
  const graphemes = useMemo(() => Array.from(currentWord), [currentWord]);

  useEffect(() => {
    if (!shouldStart || wordsToAnimate.length === 0 || reduceMotion) return;

    const isFirstPause = delay > 0 && charIndex === 0 && displayedText === "";
    const wait = isFirstPause
      ? delay
      : phase === "typing"
        ? typeSpeed
        : phase === "deleting"
          ? deletingSpeed
          : pauseDelay;

    const timeout = setTimeout(() => {
      if (phase === "typing") {
        if (charIndex < graphemes.length) {
          setDisplayedText(graphemes.slice(0, charIndex + 1).join(""));
          setCharIndex(charIndex + 1);
        } else if (loop || wordsToAnimate.length > 1) {
          setPhase("pause");
        }
      } else if (phase === "pause") {
        setPhase("deleting");
      } else if (charIndex > 0) {
        setDisplayedText(graphemes.slice(0, charIndex - 1).join(""));
        setCharIndex(charIndex - 1);
      } else {
        setWordIndex((wordIndex + 1) % wordsToAnimate.length);
        setDisplayedText("");
        setPhase("typing");
      }
    }, wait);

    return () => clearTimeout(timeout);
  }, [
    shouldStart,
    reduceMotion,
    phase,
    charIndex,
    wordIndex,
    displayedText,
    graphemes,
    wordsToAnimate.length,
    loop,
    typeSpeed,
    deletingSpeed,
    pauseDelay,
    delay,
  ]);

  const isComplete =
    reduceMotion ||
    (!loop &&
      wordsToAnimate.length <= 1 &&
      charIndex >= graphemes.length &&
      phase !== "deleting");
  const visibleText = reduceMotion ? currentWord : displayedText;

  const cursor =
    cursorStyle === "block" ? "▌" : cursorStyle === "underscore" ? "_" : "|";

  return (
    <motion.span
      ref={elementRef}
      className={cn("leading-[1.1] tracking-[-0.02em]", className)}
    >
      {visibleText}
      {showCursor && !isComplete ? (
        <span
          className={cn(
            "inline-block",
            blinkCursor && "animate-blink-cursor",
            cursorClassName
          )}
        >
          {cursor}
        </span>
      ) : null}
    </motion.span>
  );
}
