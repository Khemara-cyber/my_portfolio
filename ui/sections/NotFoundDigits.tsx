"use client";

import { motion, useReducedMotion } from "motion/react";
import { DUR, EASE, T } from "@/lib/motion";

/**
 * 404: the digits drop in one after another with a light spring (the only
 * spring on the site), then the text below fades in (`after`).
 */
export function NotFoundDigits({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <p aria-hidden lang="en" className={className}>
      {"404".split("").map((d, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduced ? false : { y: "-60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ ...T.drop, delay: 0.08 + i * 0.1, opacity: { duration: DUR.micro, ease: EASE.out, delay: 0.08 + i * 0.1 } }}
        >
          {d}
        </motion.span>
      ))}
    </p>
  );
}

/** The 404 text: fades in once the digits have landed */
export function AfterDigits({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.medium, ease: EASE.out, delay: 0.55 }}
    >
      {children}
    </motion.div>
  );
}
