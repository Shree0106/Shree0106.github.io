interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#B69AFF]/20 bg-[#8957E5]/10 px-3 py-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B69AFF]" />
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#C8B5FF]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-[#A19DB5] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
