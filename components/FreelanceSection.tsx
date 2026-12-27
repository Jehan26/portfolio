import { portfolioData } from "@/lib/portfolio-data";

export default function FreelanceSection() {
  const freelance = portfolioData.freelance;

  return (
    <section id="freelance" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          {freelance.heading}
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          {freelance.intro}
        </p>

        <div className="grid w-full gap-6 md:grid-cols-2">
          {freelance.services.map((service) => (
            <article
              key={service.title}
              className="interactive-card flex h-full flex-col items-center justify-center rounded-3xl p-6 text-center backdrop-blur-xl"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {service.detail}
              </p>
            </article>
          ))}
        </div>

        <p className="max-w-3xl text-base leading-8 text-slate-300">
          {freelance.process}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={freelance.primaryCta.href}
            className="interactive-button inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300"
          >
            {freelance.primaryCta.label}
          </a>

          <a
            href={freelance.secondaryCta.href}
            target="_blank"
            rel="noreferrer"
            className="interactive-button inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-cyan-300/30 hover:bg-white/10"
          >
            {freelance.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
