import { portfolioData } from "@/lib/portfolio-data";

export default function ResearchWorkSection() {
  return (
    <section id="research" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Research Work
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          Research systems and ongoing work
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          Current and past research engineering work, from OCR pipelines to
          memory-system design and experimentation.
        </p>

        <div className="grid w-full gap-6 md:grid-cols-2">
          {portfolioData.researchExperiences.map((item) => (
            <article
              key={item.title}
              className="interactive-card flex h-full flex-col items-center rounded-3xl p-6 text-center backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                {item.period}
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">
                {item.title}
              </h3>
              <ul className="mt-6 flex w-full list-none flex-col gap-3 text-sm leading-7 text-slate-300">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="rounded-2xl border border-white/8 bg-slate-950/40 px-4 py-3"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
