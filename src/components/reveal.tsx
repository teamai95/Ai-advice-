"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Scroll-in reveal (fade + 28px rise), staggered by index, like the original design. */
export function Reveal({
  children,
  className,
  index = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  id?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
