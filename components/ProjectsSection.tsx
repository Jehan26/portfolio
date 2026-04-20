import { portfolioData } from "@/lib/portfolio-data";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 0C5.372 0 0 5.373 0 12a12 12 0 0 0 8.207 11.386c.6.113.793-.258.793-.576v-2.233c-3.338.726-4.034-1.415-4.034-1.415-.545-1.386-1.332-1.755-1.332-1.755-1.09-.745.082-.729.082-.729 1.205.084 1.839 1.236 1.839 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.304.762-1.604-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.469-2.381 1.236-3.22-.124-.304-.535-1.525.117-3.176 0 0 1.008-.323 3.301 1.23a11.48 11.48 0 0 1 3.004-.404c1.018.005 2.046.138 3.004.404 2.293-1.553 3.3-1.23 3.3-1.23.653 1.651.242 2.872.118 3.176.77.839 1.235 1.91 1.235 3.22 0 4.61-2.804 5.625-5.475 5.922.43.37.823 1.102.823 2.222v3.293c0 .32.192.69.8.576A12.002 12.002 0 0 0 24 12c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Projects
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          AI systems built for real-world product use
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          These projects combine model development, evaluation, and interface
          design across healthcare AI, career intelligence, OCR, and multimodal
          systems.
        </p>

        <div className="grid w-full gap-6 md:grid-cols-2">
          {portfolioData.projects.map((project) => (
            <article
              key={project.title}
              className="interactive-card flex h-full flex-col items-center rounded-3xl p-6 text-center backdrop-blur-xl"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-slate-950/50 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <ul className="mt-6 flex w-full list-none flex-col gap-3 text-center text-sm leading-7 text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="rounded-2xl border border-white/8 bg-slate-950/40 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="interactive-button mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:border-cyan-300/30 hover:bg-white/10"
              >
                <GithubIcon />
                GitHub
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
