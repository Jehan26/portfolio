"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function SiteBackground() {
  const { scrollY } = useScroll();
  const indigoY = useTransform(scrollY, [0, 2200], [0, 90]);
  const violetY = useTransform(scrollY, [0, 2200], [0, -70]);
  const amberY = useTransform(scrollY, [0, 2200], [0, 55]);
  const gridY = useTransform(scrollY, [0, 2200], [0, 46]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0B0F14_0%,#0D1727_38%,#102247_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(64,97,255,0.12),transparent_34%),radial-gradient(circle_at_50%_12%,rgba(99,102,241,0.06),transparent_24%),radial-gradient(circle_at_bottom,rgba(13,31,63,0.88),transparent_60%)]" />

      <motion.div
        style={{ y: indigoY }}
        className="absolute left-[-16rem] top-[-12rem] h-[38rem] w-[38rem] rounded-full bg-[#6366F1]/10 blur-[160px]"
        animate={{
          x: ["0%", "16%", "3%"],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      <motion.div
        style={{ y: violetY }}
        className="absolute right-[-10rem] top-[18%] h-[28rem] w-[28rem] rounded-full bg-[#8b5cf6]/8 blur-[150px]"
        animate={{
          x: ["0%", "-12%", "0%"],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      <motion.div
        style={{ y: amberY }}
        className="absolute bottom-[-12rem] left-[22%] h-[22rem] w-[22rem] rounded-full bg-[#fb923c]/6 blur-[130px]"
        animate={{
          x: ["0%", "8%", "0%"],
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          y: gridY,
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)",
          backgroundSize: "68px 68px",
          backgroundPosition: "center center",
        }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.12)_0%,rgba(5,8,22,0.05)_30%,rgba(5,8,22,0.3)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,transparent_32%,rgba(5,8,22,0.48)_70%,rgba(5,8,22,0.94)_100%)]" />
    </div>
  );
}
