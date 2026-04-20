"use client";

import DotField from "@/components/DotField";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import { portfolioData } from "@/lib/portfolio-data";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 overflow-hidden px-6 py-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <DotField
          dotRadius={1.4}
          dotSpacing={18}
          bulgeStrength={48}
          cursorRadius={360}
          glowRadius={140}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom="rgba(56, 189, 248, 0.18)"
          gradientTo="rgba(129, 140, 248, 0.12)"
          glowColor="rgba(34, 211, 238, 0.18)"
        />
      </div>

      <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(103,232,249,0.12),transparent_70%)]" />

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8">
        <div className="w-full">
          <ScrollStack
            useWindowScroll
            itemDistance={96}
            itemScale={0.035}
            itemStackDistance={34}
            stackPosition="18%"
            scaleEndPosition="9%"
            baseScale={0.88}
            rotationAmount={-1.2}
            blurAmount={0.55}
          >
            {portfolioData.certifications.map((item) => (
              <ScrollStackItem key={`${item.title}-${item.period}`}>
                <article className="interactive-card mx-auto flex min-h-[280px] w-full max-w-[860px] flex-col justify-between rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,30,0.88),rgba(6,10,24,0.96))] p-8 shadow-[0_28px_80px_rgba(2,8,23,0.28)] backdrop-blur-2xl">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-2xl">
                      <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/75">
                        {item.period}
                      </p>
                      <h3 className="mt-4 font-serif text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">
                        {item.title}
                      </h3>
                    </div>

                    <div className="rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
                      {item.issuer}
                    </div>
                  </div>

                  <p className="mt-8 max-w-3xl text-base leading-8 text-slate-300">
                    {item.detail}
                  </p>
                </article>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
