"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DUR, EASE } from "@/lib/motion";

/** The 404 text: fades in once the digits have landed */
export function AfterDigits({ children, className }: { children: ReactNode; className?: string }) {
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
