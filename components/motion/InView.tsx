"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { DURATION, EASE_OUT } from "@/lib/motion";

/**
 * The site's one reveal: opacity + 12px, 400ms, once. It starts when the
 * block's top passes 85% of the viewport, so content is already settled
 * by the time you read it. Use on section-level blocks, not every line.
 */
export function InView({
  children,
  delay = 0,
  className,
  style,
}: {
  children?: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      data-inview
      className={className}
      style={style}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: DURATION.reveal, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
