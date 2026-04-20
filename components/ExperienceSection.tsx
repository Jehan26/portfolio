import { portfolioData } from "@/lib/portfolio-data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Internships
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          Internship experience across AI, analytics, cloud, and security
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          A detailed view of the internships that shaped my engineering,
          research, analytics, and product-building practice.
        </p>

        <div className="grid w-full gap-6 md:grid-cols-2">
          {portfolioData.experiences.map((item) => (
            <article
              key={`${item.title}-${item.period}`}
              className="flex h-full flex-col items-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center shadow-[0_24px_60px_rgba(2,8,23,0.18)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/25"
            >
              <p className="text-xs uppercase tracking-[0.26em] text-slate-400">
                {item.period}
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-cyan-100">
                {item.organization}
              </p>

              <ul className="mt-6 flex w-full list-none flex-col gap-3 text-center text-sm leading-7 text-slate-300">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="rounded-2xl border border-white/8 bg-slate-950/40 px-4 py-3">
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
