import { portfolioData } from "@/lib/portfolio-data";

export default function EducationSection() {
  const education = portfolioData.education;

  return (
    <section id="education" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Education
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          Academic foundation in computer science and AI
        </h2>

        <div className="w-full rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_24px_60px_rgba(2,8,23,0.18)] backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
            {education.period}
          </p>
          <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
            {education.institution}
          </h3>
          <p className="mt-3 text-lg text-slate-200">{education.degree}</p>
          <p className="mt-2 text-base text-cyan-100">CGPA: {education.cgpa}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {education.coursework.map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-50"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
