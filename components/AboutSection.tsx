"use client";

import ProfileCard from "@/components/ProfileCard";
import { portfolioData } from "@/lib/portfolio-data";

export default function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          About
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          AI engineering with research depth and product focus
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          {portfolioData.bio}
        </p>

        <div className="grid w-full gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="interactive-card rounded-3xl p-4 backdrop-blur-xl">
            <ProfileCard
              avatarUrl={portfolioData.profileImage}
              name={portfolioData.name}
              title={portfolioData.title}
              handle="jehan26"
              status="Open to AI/ML, product, and research roles"
              contactText="Reach Out"
              onContactClick={() => {
                const section = document.querySelector("#contacts");
                section?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {portfolioData.stats.map((item) => (
              <div
                key={item.label}
                className="interactive-card flex min-h-[150px] flex-col items-center justify-center rounded-3xl p-6 text-center backdrop-blur-xl"
              >
                <p className="text-4xl font-bold tracking-[-0.05em] text-white">
                  {item.value}
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.22em] text-slate-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="interactive-card flex w-full max-w-4xl items-center justify-center rounded-3xl p-4 backdrop-blur-xl">
          <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/40 px-6 py-5">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.16),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.1),transparent_28%)]" />
            <div className="relative flex flex-wrap items-center justify-center gap-3">
              {portfolioData.education.coursework.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-300/20 bg-cyan-400/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
