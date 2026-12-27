"use client";

import { ArrowDownRight, GraduationCap, Mail, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 0C5.372 0 0 5.373 0 12a12 12 0 0 0 8.207 11.386c.6.113.793-.258.793-.576v-2.233c-3.338.726-4.034-1.415-4.034-1.415-.545-1.386-1.332-1.755-1.332-1.755-1.09-.745.082-.729.082-.729 1.205.084 1.839 1.236 1.839 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.304.762-1.604-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.469-2.381 1.236-3.22-.124-.304-.535-1.525.117-3.176 0 0 1.008-.323 3.301 1.23a11.48 11.48 0 0 1 3.004-.404c1.018.005 2.046.138 3.004.404 2.293-1.553 3.3-1.23 3.3-1.23.653 1.651.242 2.872.118 3.176.77.839 1.235 1.91 1.235 3.22 0 4.61-2.804 5.625-5.475 5.922.43.37.823 1.102.823 2.222v3.293c0 .32.192.69.8.576A12.002 12.002 0 0 0 24 12c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.67H9.33V9h3.42v1.56h.05c.47-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43A2.06 2.06 0 1 1 5.34 3.3a2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "GitHub",
    href: portfolioData.github,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: portfolioData.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: `mailto:${portfolioData.email}`,
    icon: Mail,
  },
  {
    label: "Google Scholar",
    href: portfolioData.scholar,
    icon: GraduationCap,
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden px-6 pb-20 pt-32 lg:pt-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.035),transparent_34%),radial-gradient(circle_at_50%_24%,rgba(103,232,249,0.08),transparent_18%)]" />
      <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(129,140,248,0.12),transparent_72%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-cyan-300/18 bg-cyan-300/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-100/85">
            <Sparkles className="h-3.5 w-3.5" />
            {portfolioData.role}
          </div>

          <h1 className="animate-fade-up animation-delay-100 mt-6 font-serif text-5xl font-bold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
            {portfolioData.name}
          </h1>

          <h2 className="animate-fade-up animation-delay-200 mt-5 max-w-3xl text-2xl font-semibold text-slate-100 sm:text-3xl">
            {portfolioData.title}
          </h2>

          <p className="animate-fade-up animation-delay-300 mt-5 max-w-2xl text-lg leading-8 text-cyan-100/90">
            {portfolioData.tagline}
          </p>

          <p className="animate-fade-up animation-delay-400 mt-5 max-w-2xl text-base leading-8 text-slate-300">
            {portfolioData.intro}
          </p>

          <div className="animate-fade-up animation-delay-500 mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="interactive-button shimmer-button inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_45px_rgba(14,165,233,0.22)] transition duration-300"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#freelance"
              className="interactive-button inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-cyan-300/30 hover:bg-white/10"
            >
              Hire Me
            </a>
          </div>

          <div className="animate-fade-up animation-delay-700 mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="interactive-button inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-200 transition duration-300 hover:border-cyan-300/30 hover:text-cyan-100"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="animate-fade-up animation-delay-500 grid gap-4">
          <div className="interactive-card rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,30,0.8),rgba(6,10,24,0.92))] p-6 backdrop-blur-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/75">
                  Available For
                </p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">
                  Research-led product work
                </p>
              </div>

              <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">
                {portfolioData.heroAvailability}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  Location
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm text-slate-200">
                  <MapPin className="h-4 w-4 text-cyan-200" />
                  {portfolioData.location}
                </div>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  Contact
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm text-slate-200">
                  <Mail className="h-4 w-4 text-cyan-200" />
                  {portfolioData.email}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {portfolioData.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`interactive-card animate-fade-up rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-xl ${
                  index > 1 ? "animation-delay-700" : "animation-delay-500"
                }`}
              >
                <p className="font-serif text-3xl font-bold tracking-[-0.05em] text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
