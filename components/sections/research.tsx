"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { portfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

export function Research() {
  return (
    <section id="research" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Research & Publications"
          title="Research that connects experimentation with usable outcomes."
          description="A publication list presented as a clean card-based timeline, keeping the emphasis on venue, status, and focus area."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioData.research.map((item, index) => (
            <ScrollReveal key={`${item.title}-${item.year}`} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -8, scale: 1.012 }}
                transition={{ duration: 0.25 }}
                className="glass-card interactive-card rounded-[1.75rem] p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                      {item.venue}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
                    {item.year}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
                  <span className="rounded-full border border-white/8 bg-white/[0.03] px-4 py-2">
                    {item.publisher}
                  </span>
                  <span className="rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-4 py-2 text-[#c7d2fe]">
                    {item.status}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-7 text-slate-400">
                  {item.summary}
                </p>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
