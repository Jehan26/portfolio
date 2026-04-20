"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

export function ProjectGrid() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-slate-400">
              Bottom Portfolio Grid
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.04em] text-white sm:text-5xl">
              Three more visual experiments from the portfolio.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-300">
            Stronger visual blocks, denser color treatment, and a slightly bolder card composition close the page.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {portfolioData.moreProjects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card interactive-card group overflow-hidden rounded-[2rem]"
              >
                <div
                  className={`relative min-h-[17rem] overflow-hidden border-b border-white/10 ${
                    index === 0
                      ? "bg-[radial-gradient(circle_at_20%_20%,rgba(124,140,255,0.45),transparent_42%),linear-gradient(135deg,#081224,#122449,#07101e)]"
                      : index === 1
                        ? "bg-[radial-gradient(circle_at_72%_18%,rgba(139,92,246,0.4),transparent_40%),linear-gradient(135deg,#0a1326,#101d3a,#07101e)]"
                        : "bg-[radial-gradient(circle_at_30%_30%,rgba(251,146,60,0.34),transparent_36%),linear-gradient(135deg,#0b1325,#102146,#07101e)]"
                  }`}
                >
                  <div className="absolute inset-x-6 top-6 flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-slate-200/80">
                    <span>Case Study</span>
                    <span>0{index + 1}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-3xl tracking-[-0.03em] text-white">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {project.solution}
                  </p>

                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="interactive-button mt-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white"
                  >
                    Open Case
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
