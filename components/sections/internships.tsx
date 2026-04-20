"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { portfolioData, type InternshipItem } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

function InternshipCard({ item }: { item: InternshipItem }) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.012 }}
      transition={{ duration: 0.25 }}
      className="glass-card interactive-card rounded-[1.75rem] p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
            {item.organization}
          </p>
          <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-white">
            {item.title}
          </h3>
        </div>
        <span className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
          {item.period}
        </span>
      </div>

      <div className="mt-5 inline-flex rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#c7d2fe]">
        {item.focus}
      </div>

      <p className="mt-5 text-sm leading-7 text-slate-400">{item.summary}</p>
    </motion.article>
  );
}

export function Internships() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="internships" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Internships"
          title="Hands-on experience across research, cloud ML, and data work."
          description="Core internships stay up front, while additional experiences remain accessible through a compact collapsible section."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioData.coreInternships.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.08}>
              <InternshipCard item={item} />
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setIsExpanded((current) => !current)}
            className="flex w-full items-center justify-between rounded-[1.25rem] px-4 py-4 text-left transition-colors hover:bg-white/[0.04]"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                Other Experience
              </p>
              <p className="mt-2 text-lg font-medium text-white">
                Cybersecurity, SQL, Data Analyst, and Forage simulation programs
              </p>
            </div>
            <motion.span animate={{ rotate: isExpanded ? 180 : 0 }}>
              <ChevronDown className="h-5 w-5 text-slate-300" />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="grid gap-5 px-4 pb-4 pt-2 md:grid-cols-2">
                  {portfolioData.otherInternships.map((item, index) => (
                    <ScrollReveal key={item.title} delay={index * 0.06}>
                      <InternshipCard item={item} />
                    </ScrollReveal>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
