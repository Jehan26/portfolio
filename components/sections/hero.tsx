"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Download } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

const HeroTorus = dynamic(
  () => import("@/components/3d/hero-torus").then((mod) => mod.HeroTorus),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(124,140,255,0.18)_0%,rgba(124,140,255,0.05)_42%,transparent_72%)]" />
    ),
  }
);

const revealEase = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-24 pt-32 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 26, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.75, ease: revealEase }}
        className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center"
      >
        <div className="relative mt-2 h-[240px] w-full max-w-[240px] opacity-70 sm:h-[280px] sm:max-w-[280px] lg:h-[300px] lg:max-w-[300px]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(124,140,255,0.16)_0%,rgba(124,140,255,0.05)_40%,transparent_72%)] blur-3xl" />
          <HeroTorus />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.55, ease: revealEase }}
          className="mt-8 text-[11px] uppercase tracking-[0.32em] text-slate-400"
        >
          AI/ML Engineer &amp; Full Stack Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.28, duration: 0.72, ease: revealEase }}
          className="mt-5 max-w-4xl font-serif text-6xl leading-none tracking-[-0.05em] text-white sm:text-7xl lg:text-[6.6rem]"
        >
          {portfolioData.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.62, ease: revealEase }}
          className="mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base"
        >
          Building intelligent systems that solve real-world problems
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.6, ease: revealEase }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#work"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="interactive-button inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-7 py-3 text-sm font-medium text-white backdrop-blur-md"
          >
            View Work
            <ArrowRight className="h-4 w-4" />
          </motion.a>
          <motion.a
            href={portfolioData.resumeHref}
            download
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="interactive-button inline-flex items-center gap-2 rounded-full border border-white/14 px-7 py-3 text-sm font-medium text-slate-100 transition-colors hover:bg-white/[0.04]"
          >
            Download Resume
            <Download className="h-4 w-4" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
