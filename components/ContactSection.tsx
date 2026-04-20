"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 0C5.372 0 0 5.373 0 12a12 12 0 0 0 8.207 11.386c.6.113.793-.258.793-.576v-2.233c-3.338.726-4.034-1.415-4.034-1.415-.545-1.386-1.332-1.755-1.332-1.755-1.09-.745.082-.729.082-.729 1.205.084 1.839 1.236 1.839 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.304.762-1.604-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.469-2.381 1.236-3.22-.124-.304-.535-1.525.117-3.176 0 0 1.008-.323 3.301 1.23a11.48 11.48 0 0 1 3.004-.404c1.018.005 2.046.138 3.004.404 2.293-1.553 3.3-1.23 3.3-1.23.653 1.651.242 2.872.118 3.176.77.839 1.235 1.91 1.235 3.22 0 4.61-2.804 5.625-5.475 5.922.43.37.823 1.102.823 2.222v3.293c0 .32.192.69.8.576A12.002 12.002 0 0 0 24 12c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.67H9.33V9h3.42v1.56h.05c.47-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43A2.06 2.06 0 1 1 5.34 3.3a2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

const infoCards = [
  {
    label: "Email",
    value: portfolioData.email,
    href: `mailto:${portfolioData.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/Jehan26",
    href: portfolioData.github,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/jehan-b-5842a02a6",
    href: portfolioData.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "Phone",
    value: portfolioData.phone,
    href: "tel:+919790180872",
    icon: Phone,
  },
  {
    label: "Location",
    value: portfolioData.location,
    href: "#about",
    icon: MapPin,
  },
];

export default function ContactSection() {
  return (
    <section id="contacts" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Contacts
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          Let&apos;s build something meaningful
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          Open to AI/ML opportunities, product engineering work, collaborations,
          and research conversations.
        </p>

        <div className="interactive-card flex w-full max-w-4xl flex-col items-center rounded-3xl px-6 py-8 text-center backdrop-blur-xl sm:px-10">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-100/80">
            Reach Me Directly
          </p>
          <h3 className="mt-4 font-serif text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">
            Open for internships, roles, and collaborations
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
            If you want to discuss an AI/ML role, a full-stack product, or
            research collaboration, you can reach me directly through any of
            the channels below.
          </p>
          <a
            href={`mailto:${portfolioData.email}`}
            className="interactive-button mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300"
          >
            Email Me
          </a>
        </div>

        <div className="grid w-full gap-4 md:grid-cols-2 xl:grid-cols-3">
          {infoCards.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="interactive-card group flex items-center justify-between rounded-3xl p-5 text-left backdrop-blur-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-cyan-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-100">
                      {item.value}
                    </p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
