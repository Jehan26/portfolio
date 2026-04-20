"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

const featuredProject = portfolioData.featuredProjects[2];

export function FeaturedSpotlight() {
  return (
    <section id="work" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.92fr] lg:items-center">
          <ScrollReveal direction="left">
            <div className="glass-card interactive-card overflow-hidden rounded-[2.2rem] p-4 sm:p-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.7rem] border border-white/10">
                <Image
                  src="/featured-project-visual.svg"
                  alt={`${featuredProject.title} visual preview`}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:pl-6">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-400">
              Featured Spotlight
            </p>
            <h2 className="mt-5 font-serif text-5xl tracking-[-0.05em] text-white sm:text-6xl">
              {featuredProject.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              {featuredProject.solution}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {featuredProject.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
              {featuredProject.problem} {featuredProject.impact}
            </p>

            <motion.a
              href={featuredProject.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="interactive-button mt-10 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white"
            >
              View Project
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
