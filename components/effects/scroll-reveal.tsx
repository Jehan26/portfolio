"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const directionOffset = {
    up: { y: 24 },
    down: { y: -24 },
    left: { x: 24 },
    right: { x: -24 },
  };

  const hiddenState = shouldReduceMotion
    ? { opacity: 0 }
    : {
        opacity: 0,
        filter: "blur(6px)",
        ...directionOffset[direction],
      };

  const visibleState = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, filter: "blur(0px)", x: 0, y: 0 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={hiddenState}
      animate={isInView ? visibleState : hiddenState}
      transition={{
        duration: shouldReduceMotion ? 0.25 : 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
