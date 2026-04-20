"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useMemo } from "react";

const Hyperspeed = dynamic(() => import("./Hyperspeed"), { ssr: false });

const HYPERSPEED_OPTIONS = {
  distortion: "turbulentDistortion",
  length: 400,
  roadWidth: 10,
  islandWidth: 2,
  lanesPerRoad: 4,
  fov: 90,
  fovSpeedUp: 150,
  speedUp: 2,
  carLightsFade: 0.4,
  totalSideLightSticks: 20,
  lightPairsPerRoadWay: 40,
  shoulderLinesWidthPercentage: 0.05,
  brokenLinesWidthPercentage: 0.1,
  brokenLinesLengthPercentage: 0.5,
  lightStickWidth: [0.12, 0.5],
  lightStickHeight: [1.3, 1.7],
  movingAwaySpeed: [60, 80],
  movingCloserSpeed: [-120, -160],
  carLightsLength: [400 * 0.03, 400 * 0.2],
  carLightsRadius: [0.05, 0.14],
  carWidthPercentage: [0.3, 0.5],
  carShiftX: [-0.8, 0.8],
  carFloorSeparation: [0, 5],
  colors: {
    roadColor: 0x080808,
    islandColor: 0x0a0a0a,
    background: 0x000000,
    shoulderLines: 0xffffff,
    brokenLines: 0xffffff,
    leftCars: [0x00c8f0, 0x0e5ea5, 0x324555],
    rightCars: [0x00c8f0, 0x6750a2, 0x03b3c3],
    sticks: 0x00c8f0,
  },
};

export default function CTABanner() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: "420px", background: "#000" }}
    >
      {/* Hyperspeed WebGL background — click/hold to speed up */}
      <div className="absolute inset-0 z-0">
        <Hyperspeed effectOptions={HYPERSPEED_OPTIONS} />
      </div>

      {/* Dark gradient overlay — content readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative z-[2] flex flex-col items-center justify-center text-center px-6"
        style={{ minHeight: "420px" }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[#00c8f0] text-xs uppercase tracking-[0.25em] mb-4"
        >
          · Open to Opportunities ·
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-[Outfit] font-extrabold text-white leading-[1.05] tracking-tight mb-10"
          style={{ fontSize: "clamp(2rem,6vw,4rem)", letterSpacing: "-0.04em" }}
        >
          LET&apos;S BUILD SOMETHING
          <br />
          <span className="text-[#00c8f0]">INTELLIGENT</span>
        </motion.h2>

        <motion.a
          href="/resume.pdf"
          download
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block bg-[#00c8f0] text-[#050a12] font-[Outfit] font-bold text-sm
                     tracking-[0.05em] px-12 py-4 rounded-lg no-underline
                     shadow-[0_0_30px_rgba(0,200,240,0.4)] transition-shadow duration-300
                     hover:shadow-[0_0_50px_rgba(0,200,240,0.7)]"
        >
          Download Resume
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-5 text-[#4a5e80] text-xs font-mono tracking-widest"
        >
          Click &amp; hold anywhere to accelerate →
        </motion.p>
      </div>
    </section>
  );
}
