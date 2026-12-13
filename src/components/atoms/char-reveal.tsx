"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface CharRevealProps {
  text: string;
  className?: string;
  /** Delay before animation starts (ms) */
  delay?: number;
  /** Stagger between each character (ms) */
  stagger?: number;
  /** Duration of each character reveal (s) */
  duration?: number;
  /** "mount" is plain CSS so it plays before JavaScript loads; "viewport" waits for scroll */
  trigger?: "mount" | "viewport";
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

type BezierCurve = [number, number, number, number];
const ease: BezierCurve = [0.215, 0.61, 0.355, 1];

/**
 * Reveals text character by character with a clip-path + translateY animation.
 * Inspired by Clay Boan's character-level text reveals.
 */
export function CharReveal({
  text,
  className,
  delay = 0,
  stagger = 0.02,
  duration = 0.6,
  trigger = "mount",
  as: Tag = "span",
}: CharRevealProps) {
  const words = text.split(" ");
  const delayS = delay / 1000;

  if (trigger === "mount") {
    let index = 0;
    return (
      <span className={cn("inline-flex flex-wrap gap-x-[0.25em]", className)} aria-label={text}>
        {words.map((word, wi) => (
          <span key={wi} className="inline-flex">
            {word.split("").map((char, ci) => (
              <span
                key={ci}
                className="inline-block animate-char-reveal"
                style={{
                  animationDelay: `calc(var(--intro-pace) * ${(delayS + stagger * index++).toFixed(2)}s)`,
                  animationDuration: `${duration}s`,
                }}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delayS } },
  };

  // Negative insets: glyphs overhang their box (tight tracking and leading),
  // so a 0% inset slices curves and descenders.
  const charVariants = {
    hidden: {
      clipPath: "inset(-30% -30% 100% -30%)",
      y: "0.3em",
      opacity: 0,
    },
    visible: {
      clipPath: "inset(-30% -30% -30% -30%)",
      y: "0em",
      opacity: 1,
      transition: { duration, ease },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
      className={cn("inline-flex flex-wrap gap-x-[0.25em]", className)}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-flex">
          {word.split("").map((char, ci) => (
            <motion.span
              key={ci}
              variants={charVariants}
              className="inline-block"
              style={{ display: "inline-block" }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.span>
  );
}
