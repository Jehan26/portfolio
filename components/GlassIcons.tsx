import type { ReactNode } from "react";

type GlassIconItem = {
  label: string;
  icon: ReactNode;
};

type GlassIconsProps = {
  items: GlassIconItem[];
};

export default function GlassIcons({ items }: GlassIconsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="interactive-card group flex min-w-[140px] items-center justify-center gap-3 rounded-2xl px-5 py-4 text-center backdrop-blur-xl hover:bg-white/10"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-cyan-200">
            {item.icon}
          </span>
          <span className="text-sm font-medium tracking-wide text-slate-100">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
