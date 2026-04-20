"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { portfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export function Contact() {
  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal className="glass-card rounded-[2rem] p-8 md:p-10">
            <SectionHeading
              eyebrow="Contact"
              title="Open to building useful AI products with ambitious teams."
              description="For hiring, collaboration, research discussions, or product work, email is the fastest path. GitHub and LinkedIn stay close by for context."
              className="mb-0"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a
                href={`mailto:${portfolioData.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="interactive-button inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(99,102,241,0.28)] transition-colors hover:bg-[#7377f7]"
              >
                Send Email
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                href={portfolioData.resumeHref}
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="interactive-button inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors hover:bg-white/[0.08]"
              >
                Download Resume
              </motion.a>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-3">
            {portfolioData.socialLinks.map((link, index) => {
              const Icon = iconMap[link.icon];
              const external = link.href.startsWith("http");

              return (
                <ScrollReveal key={link.label} delay={index * 0.08}>
                  <motion.a
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    whileHover={{ y: -8, scale: 1.012 }}
                    transition={{ duration: 0.25 }}
                    className="glass-card interactive-card flex h-full flex-col justify-between rounded-[1.75rem] p-6"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6366F1]/12 text-[#A5B4FC]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mt-10">
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                        {link.label}
                      </p>
                      <p className="mt-3 text-lg font-medium text-white">
                        {link.value}
                      </p>
                    </div>
                  </motion.a>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
