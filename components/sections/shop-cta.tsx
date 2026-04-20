"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function ShopCta() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="glass-card relative overflow-hidden rounded-[2.4rem] px-8 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute left-1/2 top-0 h-52 w-52 -translate-x-1/2 rounded-full bg-[#6366F1]/12 blur-[120px]" />
          <div className="absolute bottom-0 left-[16%] h-36 w-36 rounded-full bg-[#fb923c]/8 blur-[110px]" />

          <div className="relative">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-400">
              Call To Action
            </p>
            <h2 className="mt-6 font-serif text-4xl tracking-[-0.04em] text-white sm:text-5xl">
              Open to building cinematic, production-ready AI products with ambitious teams.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
              If you want a system that feels technically sharp and visually considered, this portfolio is the starting point for that conversation.
            </p>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="interactive-button mt-10 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-7 py-3 text-sm font-medium text-white"
            >
              Let&apos;s Work Together
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
