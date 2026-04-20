"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/10 py-14">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="glass-card rounded-[2rem] px-7 py-8 sm:px-8 sm:py-10">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <span className="font-serif text-4xl tracking-[0.1em] text-white">
                Jehan B
              </span>
              <p className="mt-4 text-sm leading-8 text-slate-300">
                {portfolioData.availability}
              </p>
            </div>

            <nav className="flex flex-wrap gap-5 text-sm text-slate-300">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {portfolioData.socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                const external = link.href.startsWith("http");

                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="interactive-icon-button inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-200"
                    aria-label={link.label}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>{portfolioData.footerText}</p>
            <p>{portfolioData.location}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
