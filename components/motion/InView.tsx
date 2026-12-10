"use client";

import { motion, type Variants } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";

type Variant = "rise" | "fade" | "line";

const VARIANTS: Record<Variant, Variants> = {
  rise: { hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
  // Hairline that draws from the left
  line: { hidden: { scaleX: 0 }, shown: { scaleX: 1 } },
};

/** Seconds: reveals stay within 300–500ms. */
const DURATION: Record<Variant, number> = { rise: 0.45, fade: 0.4, line: 0.5 };

/** Animates once when it scrolls into view. One of three deliberate moves. */
export function InView({
  children,
  variant = "rise",
  delay = 0,
  className,
  style,
}: {
  children?: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      data-inview
      className={className}
      style={{ ...(variant === "line" ? { originX: 0 } : null), ...style }}
      variants={VARIANTS[variant]}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: DURATION[variant], ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
