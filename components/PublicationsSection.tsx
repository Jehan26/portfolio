import { portfolioData } from "@/lib/portfolio-data";

export default function PublicationsSection() {
  return (
    <section id="publications" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Publications
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          Research papers, book chapter, and patent
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          A focused view of my research work across conferences, a book
          chapter, and a patent application.
        </p>

        <div className="grid w-full gap-6 md:grid-cols-2">
          {portfolioData.publications.map((item) => (
            <article
              key={item.title}
              className="interactive-card flex h-full flex-col items-center rounded-3xl p-6 text-center backdrop-blur-xl"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.venue}</p>
              <p className="mt-5 rounded-full border border-cyan-300/20 bg-cyan-400/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-cyan-100">
                {item.status}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
