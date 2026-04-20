"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Focus, GraduationCap, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { portfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";

const quickFacts = [
  {
    label: "Education",
    value: "B.Tech CSE @ SRM",
    icon: GraduationCap,
  },
  {
    label: "Academic Profile",
    value: portfolioData.cgpa,
    icon: Focus,
  },
  {
    label: "Base",
    value: portfolioData.location,
    icon: MapPin,
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="About"
          title="Applied AI with strong engineering discipline."
          description="A short, focused introduction to Jehan’s academic background and technical direction."
        />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ScrollReveal className="glass-card rounded-[2rem] p-8 md:p-10">
            <p className="max-w-3xl text-lg leading-8 text-slate-200">
              {portfolioData.about}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {portfolioData.focus.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-4">
            <ScrollReveal>
              <motion.div
                whileHover={{ y: -7, scale: 1.012 }}
                transition={{ duration: 0.25 }}
                className="glass-card interactive-card overflow-hidden rounded-[2rem] p-3"
              >
                <div className="group relative overflow-hidden rounded-[1.5rem]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                    <motion.div
                      className="h-full w-full"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <Image
                        src={portfolioData.aboutImage}
                        alt={`${portfolioData.name} portrait`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                </div>
                <div className="px-3 pb-3 pt-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                    Profile
                  </p>
                  <p className="mt-2 text-base leading-7 text-slate-300">
                    Building AI systems with a balance of research curiosity, product clarity, and execution discipline.
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {quickFacts.map((fact, index) => {
              const Icon = fact.icon;

              return (
                <ScrollReveal key={fact.label} delay={index * 0.08}>
                  <motion.div
                    whileHover={{ y: -6, scale: 1.012 }}
                    transition={{ duration: 0.25 }}
                    className="glass-card-soft interactive-card-soft rounded-[1.5rem] p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6366F1]/12 text-[#A5B4FC]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                          {fact.label}
                        </p>
                        <p className="mt-2 text-lg font-medium text-white">
                          {fact.value}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
