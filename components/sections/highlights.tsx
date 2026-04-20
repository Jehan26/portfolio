"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { portfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

export function Highlights() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Highlights"
          title="Signals that matter at a glance."
          description="A compact snapshot of Jehan’s execution range across AI products, research, and cross-domain delivery."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {portfolioData.highlights.map((item, index) => (
            <ScrollReveal key={item.label} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ duration: 0.25 }}
                className="glass-card interactive-card rounded-[1.75rem] p-7"
              >
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  {item.label}
                </p>
                <div className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white">
                  {item.value}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.detail}
                </p>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
