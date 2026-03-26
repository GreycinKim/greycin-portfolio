export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--paper)] px-6 py-7 lg:px-[60px]">
      <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-2 text-center md:flex-row md:text-left">
        <div className="font-serif text-[16px] font-semibold text-[var(--text)]">Greycin Kim</div>
        <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
          CS + Data + Real Estate + Operations · Orange County, CA · Class of 2026
        </div>
      </div>
    </footer>
  )
}

