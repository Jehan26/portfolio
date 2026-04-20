import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-3xl", centered && "mx-auto text-center", className)}>
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.32em] text-slate-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-400 md:text-lg">
        {description}
      </p>
    </div>
  );
}
