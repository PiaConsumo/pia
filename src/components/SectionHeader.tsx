interface SectionHeaderProps {
  indexLabel: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  indexLabel,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl md:mb-12">
      <p className="font-mono text-xs font-medium tracking-wider text-emerald-400 tabular-nums">
        {indexLabel}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 text-balance sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}
