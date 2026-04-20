"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

const featuredCardIndex = 2;

export function PortfolioCards() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-slate-400">
              Featured Projects
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl tracking-[-0.04em] text-white sm:text-5xl">
              Four selected builds arranged in a stable, responsive grid.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-300">
            One card carries extra visual weight, while the rest stay evenly aligned so the layout remains clean across breakpoints.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.featuredProjects.map((project, index) => {
            const isFeatured = index === featuredCardIndex;

            return (
              <ScrollReveal key={project.title} delay={index * 0.08}>
                <motion.article
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`glass-card interactive-card relative h-full overflow-hidden rounded-[2rem] p-6 ${
                    isFeatured ? "md:min-h-[26rem] md:p-7" : "min-h-[20rem]"
                  }`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-32 ${
                      isFeatured
                        ? "bg-[linear-gradient(135deg,rgba(124,140,255,0.22),rgba(139,92,246,0.06),transparent_70%)]"
                        : "bg-[linear-gradient(135deg,rgba(124,140,255,0.14),rgba(251,146,60,0.05),transparent_72%)]"
                    }`}
                  />

                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                      {isFeatured ? "Featured Capsule" : "Portfolio Card"}
                    </p>
                    <h3 className="mt-5 font-serif text-3xl tracking-[-0.03em] text-white">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-slate-300">
                      {project.problem}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {project.stack.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
