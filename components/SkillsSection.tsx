import GlassIcons from "@/components/GlassIcons";
import { portfolioData } from "@/lib/portfolio-data";

const iconClassName = "h-5 w-5";

const skills = [
  {
    label: "Python",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <path
          d="M12 3c-4.2 0-3.9 1.82-3.9 1.82v1.88h3.95v.56H6.53S3.9 6.95 3.9 11.98c0 5.04 2.3 4.86 2.3 4.86h1.37v-1.93s-.07-2.3 2.28-2.3h3.92s2.2.04 2.2-2.12V6.88S16.3 3 12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M12 21c4.2 0 3.9-1.82 3.9-1.82V17.3h-3.95v-.56h5.52s2.63.31 2.63-4.72c0-5.04-2.3-4.86-2.3-4.86H16.4v1.93s.07 2.3-2.28 2.3h-3.92s-2.2-.04-2.2 2.12v3.61S7.7 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    label: "AI / ML",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <circle cx="6" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 12h4m2-4-4 3m0 2 4 3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Computer Vision",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "NLP",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <path d="M4 6h16v10H7l-3 3V6Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 10h8M8 13h5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Deep Learning",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <circle cx="6" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7.5 8.5 10.5 15M16.5 8.5 13.5 15M8 7h8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "SQL",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <ellipse cx="12" cy="6" rx="6.5" ry="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5.5 6v6c0 1.38 2.9 2.5 6.5 2.5s6.5-1.12 6.5-2.5V6M5.5 12v6c0 1.38 2.9 2.5 6.5 2.5s6.5-1.12 6.5-2.5v-6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Full Stack",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <rect x="3" y="4" width="18" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="14" width="8" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13" y="14" width="8" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "PyTorch / TF",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={iconClassName}>
        <path d="M8 18 5 7l7-4 7 4-3 11H8Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="m9 9 3 2 3-2M12 11v5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Skills
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          Core stack across AI and product engineering
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          The focus stays on building usable systems end to end — from model
          design and experimentation to APIs, interfaces, and deployment-ready
          application layers.
        </p>

        <GlassIcons items={skills} />

        <div className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-4">
          {portfolioData.skills.map((group) => (
            <article
              key={group.title}
              className="interactive-card flex h-full flex-col items-center rounded-3xl p-6 text-center backdrop-blur-xl"
            >
              <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-slate-950/50 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
