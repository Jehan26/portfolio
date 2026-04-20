"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { portfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Skills"
          title="A practical stack spanning code, models, and product delivery."
          description="Organized as a categorized grid so the technical range is easy to scan without turning into a wall of badges."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {portfolioData.skills.map((group, index) => (
            <ScrollReveal key={group.title} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -8, scale: 1.012 }}
                transition={{ duration: 0.25 }}
                className="glass-card interactive-card rounded-[1.75rem] p-6"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                  {group.title}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-2 text-sm text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
