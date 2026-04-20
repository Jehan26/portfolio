"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

export function CursorFollower() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const pointerX = useMotionValue(-160);
  const pointerY = useMotionValue(-160);
  const visibility = useMotionValue(0);

  const x = useSpring(pointerX, { stiffness: 180, damping: 28, mass: 0.5 });
  const y = useSpring(pointerY, { stiffness: 180, damping: 28, mass: 0.5 });
  const opacity = useSpring(visibility, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      visibility.set(1);
    };

    const handleLeave = () => {
      visibility.set(0);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, [pointerX, pointerY, shouldReduceMotion, visibility]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-28 w-28 rounded-full md:block"
        style={{
          x,
          y,
          opacity,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(99,102,241,0.05) 40%, rgba(99,102,241,0) 72%)",
          filter: "blur(18px)",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-4 w-4 rounded-full border border-white/18 bg-transparent md:block"
        style={{
          x,
          y,
          opacity,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 18px rgba(99,102,241,0.12)",
        }}
      />
    </>
  );
}
