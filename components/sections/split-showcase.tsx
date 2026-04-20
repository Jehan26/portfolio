"use client";

import Image from "next/image";
import { portfolioData } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

const splitProject = portfolioData.featuredProjects[3];

export function SplitShowcase() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <ScrollReveal direction="left">
            <div className="glass-card interactive-card overflow-hidden rounded-[2.2rem] p-4 sm:p-5">
              <div className="relative aspect-square overflow-hidden rounded-[1.8rem] border border-white/10">
                <Image
                  src="/split-showcase-visual.svg"
                  alt="Abstract project artwork"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:pl-6">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-400">
              Split Feature
            </p>
            <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-none tracking-[-0.05em] text-white sm:text-6xl lg:text-[5.5rem]">
              {splitProject.title}
            </h2>
            <p className="mt-8 max-w-xl text-base leading-8 text-slate-300">
              {splitProject.solution}
            </p>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
              The visual stays contained and balanced while the typography carries the project title with enough breathing room on every breakpoint.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
