import { portfolioData } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 text-center text-sm text-slate-400 md:flex-row md:text-left">
        <p>
          © 2026 {portfolioData.name}. Built with Next.js, TypeScript, Tailwind
          CSS, and Three.js.
        </p>
        <div className="flex items-center justify-center gap-5">
          <a href="#home" className="transition duration-300 hover:text-cyan-300">
            Home
          </a>
          <a href="#projects" className="transition duration-300 hover:text-cyan-300">
            Projects
          </a>
          <a href="#contact" className="transition duration-300 hover:text-cyan-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
