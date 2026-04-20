"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, Github } from "lucide-react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { portfolioData, type FeaturedProject } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

function ProjectCard({
  project,
  featured = false,
}: {
  project: FeaturedProject;
  featured?: boolean;
}) {
  return (
    <motion.article
      whileHover={{ y: -10, scale: 1.015 }}
      transition={{ duration: 0.25 }}
      className={`glass-card interactive-card group flex h-full flex-col rounded-[1.75rem] p-7 ${
        featured ? "min-h-[24rem]" : ""
      }`}
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Featured Project
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
            {project.title}
          </h3>
        </div>

        <motion.a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="interactive-button inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.09]"
        >
          <Github className="h-4 w-4" />
          GitHub
        </motion.a>
      </div>

      <div className="space-y-5 text-sm leading-7 text-slate-300">
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <span className="text-xs uppercase tracking-[0.26em] text-slate-500">
            Problem
          </span>
          <p className="mt-2 text-slate-300">{project.problem}</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <span className="text-xs uppercase tracking-[0.26em] text-slate-500">
            Solution
          </span>
          <p className="mt-2 text-slate-300">{project.solution}</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <span className="text-xs uppercase tracking-[0.26em] text-slate-500">
            Impact
          </span>
          <p className="mt-2 text-slate-300">{project.impact}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Projects"
          title="Selected systems built around real AI product problems."
          description="Four featured projects stay visible by default, with more work tucked into a clean expandable layer."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.featuredProjects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.08}>
              <ProjectCard project={project} featured />
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setIsExpanded((current) => !current)}
            className="interactive-button flex w-full items-center justify-between rounded-[1.25rem] px-4 py-4 text-left transition-colors hover:bg-white/[0.04]"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                More Projects
              </p>
              <p className="mt-2 text-lg font-medium text-white">
                Bharati Pro, FloraAI, and IoT Air Quality System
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
                <div className="grid gap-5 px-4 pb-4 pt-2 md:grid-cols-3">
                  {portfolioData.moreProjects.map((project, index) => (
                    <ScrollReveal key={project.title} delay={index * 0.06}>
                      <ProjectCard project={project} />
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
