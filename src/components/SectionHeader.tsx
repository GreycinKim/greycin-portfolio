type Props = {
  tag: string
  title: React.ReactNode
  subtitle: string
}

export default function SectionHeader({ tag, title, subtitle }: Props) {
  return (
    <div className="fade-up mb-14 flex flex-col items-start justify-between gap-4 border-b border-[var(--border)] pb-12 pt-[72px] md:flex-row md:items-end">
      <div>
        <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">{tag}</div>
        <h2 className="font-serif text-[clamp(30px,3vw,42px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text)]">
          {title}
        </h2>
      </div>
      <p className="max-w-[420px] text-[15px] font-light leading-[1.6] text-[var(--muted)] md:text-right">
        {subtitle}
      </p>
    </div>
  )
}

