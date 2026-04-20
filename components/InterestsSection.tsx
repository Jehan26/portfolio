import MagicBento from "@/components/MagicBento";
import { portfolioData } from "@/lib/portfolio-data";

export default function InterestsSection() {
  return (
    <section id="interests" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300/90">
          Interests
        </p>
        <h2 className="font-serif text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
          Areas I enjoy building and researching
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          These interests come directly from the systems, research, and
          internships that shape my work.
        </p>

        <MagicBento
          items={portfolioData.interests.map((item, index) => ({
            label: `Focus ${index + 1}`,
            title: item.title,
            description: item.detail,
            accent:
              [
                "rgba(99,102,241,0.52)",
                "rgba(34,211,238,0.42)",
                "rgba(139,92,246,0.46)",
                "rgba(56,189,248,0.38)",
                "rgba(124,58,237,0.42)",
                "rgba(45,212,191,0.36)",
              ][index % 6],
            wide: index === 0 || index === 4,
          }))}
        />
      </div>
    </section>
  );
}
