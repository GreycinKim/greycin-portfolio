import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'

type GalleryItem = {
  title: string
  subtitle: string
  description: string
  tags: string[]
  status: 'Live' | 'In progress' | 'Concept'
  links: { label: string; href: string }[]
}

const items: GalleryItem[] = [
  {
    title: 'Commercial Real Estate Market Dashboard',
    subtitle: 'Power BI · Orange County',
    description:
      'Interactive market reporting (pricing, inventory, absorption) designed to support disciplined CRE research and assumptions tracking.',
    tags: ['Power BI', 'Market Research', 'Analytics'],
    status: 'In progress',
    links: [
      { label: 'Request demo', href: '#contact' },
      { label: 'GitHub', href: 'https://github.com/GreycinKim' },
    ],
  },
  {
    title: 'Investment Property Analyzer',
    subtitle: 'Excel & Python',
    description:
      'Cash flow, ROI, and cap rate modeling with scenario automation for pricing and financing decisions. Built for fast, repeatable underwriting reps.',
    tags: ['Excel', 'Python', 'Financial Modeling'],
    status: 'In progress',
    links: [
      { label: 'Request sample', href: '#contact' },
      { label: 'GitHub', href: 'https://github.com/GreycinKim' },
    ],
  },
  {
    title: 'Acquisitions Memo + Underwriting Pack',
    subtitle: 'Memo format + pro forma template',
    description:
      'A clean memo + pro forma template designed to mirror real deal work: assumptions, comps logic, risks, return drivers, and recommendation.',
    tags: ['Pro Forma', 'IRR / NPV', 'Writing', 'Sensitivity Analysis'],
    status: 'Concept',
    links: [{ label: 'Request outline', href: '#contact' }],
  },
  {
    title: 'Rent Roll → NOI Bridge Template',
    subtitle: 'Excel',
    description:
      'A standardized underwriting worksheet that takes a rent roll, normalizes assumptions, and produces a clean NOI bridge with explicit drivers.',
    tags: ['Excel', 'Underwriting', 'NOI'],
    status: 'Concept',
    links: [{ label: 'Request outline', href: '#contact' }],
  },
  {
    title: 'Submarket Tracker',
    subtitle: 'Power BI / Tableau',
    description:
      'A lightweight dashboard for tracking comps, pipeline supply, absorption, and rent/price movement across OC submarkets over time.',
    tags: ['Market Research', 'Power BI', 'Tableau'],
    status: 'Concept',
    links: [{ label: 'Request outline', href: '#contact' }],
  },
  {
    title: 'Deal Screening Checklist + Scoring',
    subtitle: 'Notion / Excel',
    description:
      'A repeatable screening workflow that forces clarity on deal thesis, risk, assumptions, and “why this wins” before deep modeling.',
    tags: ['Process', 'Deal Screening', 'Operations'],
    status: 'Concept',
    links: [{ label: 'Request outline', href: '#contact' }],
  },
  {
    title: 'Construction Budget & Timeline Tracker',
    subtitle: 'Excel',
    description:
      'A simple cost code structure + timeline tracker for construction exposure: budgets, contingencies, schedule, and variance reporting.',
    tags: ['Construction', 'Budgeting', 'Timelines'],
    status: 'Concept',
    links: [{ label: 'Request outline', href: '#contact' }],
  },
  {
    title: 'Capital Stack Scenarios',
    subtitle: 'Excel',
    description:
      'Scenario library for debt/equity mixes with sensitivity tables and clean summary outputs for return drivers and risk trade-offs.',
    tags: ['Capital Structure', 'Returns', 'Sensitivity'],
    status: 'Concept',
    links: [{ label: 'Request outline', href: '#contact' }],
  },
]

function statusStyles(status: GalleryItem['status']) {
  switch (status) {
    case 'Live':
      return 'bg-[var(--accent2-light)] text-[var(--accent2)]'
    case 'In progress':
      return 'bg-[var(--accent-light)] text-[var(--accent)]'
    case 'Concept':
      return 'bg-[var(--gold-light)] text-[var(--gold)]'
  }
}

export default function ProjectsGallery() {
  return (
    <div className="mt-[var(--nav-h)]">
      <section className="border-b border-[var(--border)] bg-white">
        <div className="mx-auto max-w-[1140px] px-6 lg:px-[60px]">
          <SectionHeader
            tag="Projects Gallery"
            title={
              <>
                Work artifacts,
                <br />
                <em className="text-[var(--accent)]">not vibes.</em>
              </>
            }
            subtitle="A growing gallery of CRE-focused analysis tools and system builds. Clean, legible, and designed to map to real work."
          />

          <div className="fade-up pb-[72px]">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {items.map((p) => (
                <article
                  key={p.title}
                  className="rounded-sm border border-[var(--border)] bg-white p-6 transition hover:border-[var(--accent)] hover:shadow-[0_12px_40px_rgba(0,85,153,0.10)]"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="font-serif text-[20px] font-semibold leading-[1.2] tracking-[-0.01em] text-[var(--text)]">
                        {p.title}
                      </h3>
                      <div className="mt-1 text-[13px] font-light text-[var(--muted)]">{p.subtitle}</div>
                    </div>
                    <span className={`shrink-0 rounded-sm px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${statusStyles(p.status)}`}>
                      {p.status}
                    </span>
                  </div>

                  <p className="mt-4 text-[13.5px] font-light leading-[1.7] text-[var(--muted)]">{p.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-sm border border-[var(--border)] bg-[var(--paper)] px-2 py-[3px] font-mono text-[10px] tracking-[0.06em] text-[var(--muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {p.links.map((l) => {
                      const isExternal = l.href.startsWith('http')
                      if (l.href.startsWith('#')) {
                        return (
                          <Link
                            key={l.label}
                            to="/"
                            state={{ scrollTo: l.href.slice(1) }}
                            className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--accent)] transition hover:gap-2.5"
                          >
                            {l.label} <span>→</span>
                          </Link>
                        )
                      }
                      return (
                        <a
                          key={l.label}
                          href={l.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--accent)] transition hover:gap-2.5"
                        >
                          {l.label} <span>→</span>
                        </a>
                      )
                    })}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-sm border border-[var(--border)] bg-[var(--paper)] p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">Next additions</div>
              <ul className="mt-3 space-y-2 text-[13px] font-light leading-[1.7] text-[var(--muted)]">
                {[
                  'Underwriting template pack (rent roll → NOI bridge → return drivers).',
                  'Submarket tracker: supply, pipeline, absorption, and comp sets.',
                  'One-page deal memo format modeled after institutional writeups.',
                ].map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

