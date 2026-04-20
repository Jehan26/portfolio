"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const leftLinks = [{ label: "About", href: "#about" }];
const rightLinks = [
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -18, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-5">
        <div
          className={`glass-card rounded-full px-5 py-4 transition-all duration-500 ${
            isScrolled
              ? "border-white/14 bg-white/[0.05] shadow-[0_18px_70px_rgba(1,8,20,0.48)]"
              : "border-white/10 bg-white/[0.03]"
          }`}
        >
          <div className="hidden items-center md:grid md:grid-cols-[1fr_auto_1fr]">
            <nav className="flex items-center justify-start gap-6 text-sm text-slate-300">
              {leftLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#home"
              className="justify-self-center font-serif text-[1.95rem] tracking-[0.12em] text-white"
            >
              Jehan B
            </a>

            <nav className="flex items-center justify-end gap-6 text-sm text-slate-300">
              {rightLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:hidden">
            <div className="flex items-center justify-center">
              <a
                href="#home"
                className="font-serif text-[1.95rem] tracking-[0.12em] text-white"
              >
                Jehan B
              </a>
            </div>
            <nav className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-300">
              {[...leftLinks, ...rightLinks].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
