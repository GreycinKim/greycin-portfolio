import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'

type WorkCard = {
  icon: string
  tone: 'blue' | 'green' | 'gold' | 'slate' | 'warm' | 'teal'
  type: { label: string; kind: 'cs' | 're' | 'hybrid' }
  title: string
  desc: string
  tags: string[]
  cta: string
  to: string
}

const work: WorkCard[] = [
  {
    icon: '📊',
    tone: 'blue',
    type: { label: 'West Pak Solutions', kind: 'hybrid' },
    title: 'Operations Dashboarding & Reporting Systems',
    desc: 'Automated reporting workflows and built dashboards that translate operational data into weekly execution metrics — designed for clarity, consistency, and decision speed.',
    tags: ['SQL', 'Python', 'Power BI', 'Tableau', 'Excel'],
    cta: 'Request overview',
    to: '/contact',
  },
  {
    icon: '📦',
    tone: 'slate',
    type: { label: 'West Pak Solutions', kind: 'cs' },
    title: 'Inventory Analytics Across 12,000+ SKUs',
    desc: 'Tracked inventory, velocity, and fulfillment performance at SKU scale to surface risk, reduce noise, and focus operational action.',
    tags: ['SQL', 'PostgreSQL', 'Excel', 'Supply Chain Metrics'],
    cta: 'Discuss approach',
    to: '/contact',
  },
  {
    icon: '🔌',
    tone: 'green',
    type: { label: 'Systems + Automation', kind: 'cs' },
    title: 'API & Workflow Automation',
    desc: 'Managed e-commerce integrations and built lightweight automations that reduce manual touches and eliminate pipeline inconsistencies across systems.',
    tags: ['APIs', 'Automation', 'NetSuite', 'Amazon', 'Shopify', 'ShipStation'],
    cta: 'Request details',
    to: '/contact',
  },
  {
    icon: '📈',
    tone: 'teal',
    type: { label: 'Project', kind: 'hybrid' },
    title: 'Commercial Real Estate Market Dashboard (Power BI)',
    desc: 'Interactive market reporting for Orange County — pricing, inventory, and absorption — built to support disciplined commercial market research and assumptions tracking.',
    tags: ['Power BI', 'Market Research', 'Analytics'],
    cta: 'View project',
    to: '/projects',
  },
  {
    icon: '🏠',
    tone: 'warm',
    type: { label: 'Project', kind: 're' },
    title: 'Investment Property Analyzer (Excel & Python)',
    desc: 'Modeled cash flow, ROI, and cap rates while automating scenario analyses for pricing and financing decisions.',
    tags: ['Excel', 'Python', 'Financial Modeling'],
    cta: 'View project',
    to: '/projects',
  },
  {
    icon: '🧠',
    tone: 'gold',
    type: { label: 'Future build', kind: 're' },
    title: 'Acquisitions Memo + Underwriting Pack (In Progress)',
    desc: 'A clean memo + pro forma template designed to mirror real deal work: assumptions, comps logic, risks, return drivers, and a clear recommendation.',
    tags: ['Pro Forma', 'IRR / NPV', 'Writing', 'Sensitivity Analysis'],
    cta: 'Request sample',
    to: '/contact',
  },
]

function toneToBg(tone: WorkCard['tone']) {
  switch (tone) {
    case 'blue':
      return 'bg-[var(--accent-light)]'
    case 'green':
      return 'bg-[var(--accent2-light)]'
    case 'gold':
      return 'bg-[var(--gold-light)]'
    case 'slate':
      return 'bg-[#eef0f5]'
    case 'warm':
      return 'bg-[#f5f0e8]'
    case 'teal':
      return 'bg-[#e8f4f4]'
  }
}

function kindToColor(kind: WorkCard['type']['kind']) {
  switch (kind) {
    case 'cs':
      return 'text-[var(--accent)]'
    case 're':
      return 'text-[var(--accent2)]'
    case 'hybrid':
      return 'text-[var(--gold)]'
  }
}

export default function Home() {
  const location = useLocation()

  // If navigation from another route requested a section, scroll on mount.
  // This avoids brittle multi-route "section pages" and fixes blank-page navigation issues.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const scrollTarget = (location.state as { scrollTo?: string } | null)?.scrollTo

  useEffect(() => {
    if (!scrollTarget) return
    const el = document.getElementById(scrollTarget)
    if (!el) return
    const id = window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    return () => window.clearTimeout(id)
  }, [scrollTarget])

  return (
    <div>
      {/* HERO */}
      <section id="hero" className="mt-[var(--nav-h)] min-h-[calc(100vh-var(--nav-h))] border-b border-[var(--border)]">
        <div className="grid min-h-[calc(100vh-var(--nav-h))] grid-cols-1 lg:grid-cols-2">
          <div className="border-b border-[var(--border)] bg-[var(--paper)] px-6 py-12 lg:border-b-0 lg:border-r lg:px-[60px] lg:py-20">
            <div className="fade-up mx-auto flex h-full max-w-[1140px] flex-col justify-center">
              <div className="mb-7 flex items-center gap-2.5">
                <div className="h-[6px] w-[6px] rounded-full bg-[var(--accent)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                  Open to opportunities · Commercial real estate focus · May 2026
                </span>
              </div>

              <h1 className="font-serif text-[clamp(44px,5vw,68px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text)]">
                Greycin
                <br />
                <em className="text-[var(--accent)]">Kim</em>
              </h1>

              <p className="mt-6 max-w-[520px] text-[17px] font-light leading-[1.7] text-[var(--muted)]">
                Computer Science student at <strong className="font-medium text-[var(--text)]">Cal State Fullerton</strong>{' '}
                (May 2026) with experience in <strong className="font-medium text-[var(--text)]">operations, data, analytics, and systems</strong>.
                I build reporting pipelines, automation, and decision tools — and I’m using that skillset to break into{' '}
                <strong className="font-medium text-[var(--text)]">commercial real estate</strong> (analysis, underwriting support, and operations).
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/"
                  state={{ scrollTo: 'experience' }}
                  className="rounded-sm bg-[var(--accent)] px-7 py-[13px] text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition hover:translate-y-[-1px] hover:bg-[#00477d]"
                >
                  View Experience
                </Link>
                <Link
                  to="/contact"
                  className="rounded-sm border border-[var(--border)] bg-transparent px-7 py-[13px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--text)] transition hover:bg-[var(--off-white)] hover:border-[var(--text)]"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white px-6 py-10 lg:px-[60px] lg:py-20">
            <div className="fade-up mx-auto flex h-full max-w-[1140px] flex-col justify-center gap-5">
              <div className="flex items-center justify-between gap-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">At a Glance</div>
              </div>

              {[
                {
                  icon: '🎓',
                  bg: 'bg-[var(--accent-light)]',
                  value: 'B.S. Computer Science',
                  desc: 'CSUF · May 2026',
                },
                {
                  icon: '📊',
                  bg: 'bg-[var(--accent2-light)]',
                  value: 'Power BI · PL-300',
                  desc: 'Microsoft Power BI (Data Analyst) focus',
                },
                {
                  icon: '🏢',
                  bg: 'bg-[var(--gold-light)]',
                  value: 'Commercial Real Estate',
                  desc: 'License expected Jun 2026 · underwriting reps · OC market focus',
                },
              ].map((s) => (
                <div
                  key={s.value}
                  className="flex gap-4 rounded-sm border border-[var(--border)] p-6 transition hover:border-[var(--accent)] hover:shadow-[0_2px_16px_rgba(0,85,153,0.08)]"
                >
                  <div className={`flex h-[38px] w-[38px] items-center justify-center rounded-[4px] text-[17px] ${s.bg}`}>
                    {s.icon}
                  </div>
                  <div>
                    <div className="font-serif text-[22px] font-semibold leading-[1.2] text-[var(--text)]">{s.value}</div>
                    <div className="mt-0.5 text-[13px] font-light text-[var(--muted)]">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-b border-[var(--border)] bg-[var(--paper)]">
        <div className="mx-auto max-w-[1140px] px-6 lg:px-[60px]">
          <SectionHeader
            tag="01 — About"
            title={
              <>
                Built in operations.
                <br />
                <em className="text-[var(--accent)]">Trained in CS.</em>
              </>
            }
            subtitle="I translate messy real-world systems into reliable data, better decisions, and scalable execution."
          />

          <div className="grid grid-cols-1 gap-10 pb-[72px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="fade-up space-y-4 text-[16px] font-light leading-[1.8] text-[var(--muted)]">
              <p>
                I’m <strong className="font-medium text-[var(--text)]">Greycin Kim</strong> — a Computer Science student at{' '}
                <strong className="font-medium text-[var(--text)]">Cal State Fullerton</strong> graduating May 2026, based in{' '}
                <strong className="font-medium text-[var(--text)]">Irvine / Orange County</strong>.
              </p>
              <p>
                I’ve worked in operations environments where the difference between “close enough” and “correct” shows up in time, cost, and customer
                outcomes. My focus is building reporting and analytics that people can actually run the business on.
              </p>
              <p>
                My background is strongest at the intersection of <strong className="font-medium text-[var(--text)]">SQL/Python</strong>, BI tools, and
                process improvement — with hands-on exposure to systems like <strong className="font-medium text-[var(--text)]">NetSuite</strong> and
                e-commerce integrations.
              </p>
              <p>
                Long-term, I’m intentionally building toward <strong className="font-medium text-[var(--text)]">real estate</strong> — licensure, market
                research, and underwriting reps — with an operator mindset. I want to be the person who understands the data, the systems, the execution,
                and the business strategy.
              </p>

            </div>

            <div className="fade-up">
              <div className="flex flex-col">
                {[
                  {
                    year: '2022',
                    active: true,
                    title: 'Started at CSUF',
                    desc: 'Computer Science — software fundamentals and systems thinking.',
                    badge: { text: 'Education', tone: 'blue' as const },
                  },
                  {
                    year: 'Aug ’23',
                    active: true,
                    title: 'Data Administrator · Neoflam America',
                    desc: 'Master data for 8,000+ SKUs in NetSuite; SQL/Excel reporting and reconciliation work.',
                    badge: { text: 'Operations + Data', tone: 'blue' as const },
                  },
                  {
                    year: 'Jun ’25',
                    active: true,
                    title: 'Operations & Data Analyst Intern · West Pak Solutions',
                    desc: 'SQL/Python automation; Power BI/Tableau dashboards; e-commerce integrations.',
                    badge: { text: 'Analytics', tone: 'green' as const },
                  },
                  {
                    year: 'May ’26',
                    active: false,
                    title: 'B.S. Computer Science',
                    desc: 'California State University, Fullerton.',
                    badge: { text: 'Milestone', tone: 'blue' as const },
                  },
                  {
                    year: 'Jun ’26',
                    active: false,
                    title: 'California Real Estate License',
                    desc: 'Expected completion June 2026 · building commercial underwriting reps.',
                    badge: { text: 'Target', tone: 'green' as const },
                  },
                  {
                    year: 'Long-term',
                    active: false,
                    title: 'Development / Acquisitions / Operator Path',
                    desc: 'Grow into roles that compound systems execution with deal intelligence.',
                    badge: { text: 'Direction', tone: 'gold' as const },
                  },
                ].map((t) => (
                  <div key={t.title} className="relative flex gap-5 border-b border-[var(--border-light)] py-5 last:border-b-0">
                    <div className="w-[56px] flex-shrink-0 pt-0.5 font-mono text-[11px] text-[var(--muted)]">{t.year}</div>
                    <div
                      className={`mt-[5px] h-2 w-2 flex-shrink-0 rounded-full border-[1.5px] border-[var(--accent)] ${
                        t.active ? 'bg-[var(--accent)]' : 'bg-transparent'
                      }`}
                    />
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--text)]">{t.title}</div>
                      <div className="mt-1 text-[12.5px] font-light leading-[1.5] text-[var(--muted)]">{t.desc}</div>
                      <span
                        className={`mt-1.5 inline-block rounded-sm px-2 py-[2px] font-mono text-[10px] tracking-[0.08em] ${
                          t.badge.tone === 'blue'
                            ? 'bg-[var(--accent-light)] text-[var(--accent)]'
                            : t.badge.tone === 'green'
                              ? 'bg-[var(--accent2-light)] text-[var(--accent2)]'
                              : 'bg-[var(--gold-light)] text-[var(--gold)]'
                        }`}
                      >
                        {t.badge.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE + PROJECTS */}
      <section id="experience" className="border-b border-[var(--border)] bg-white">
        <div className="mx-auto max-w-[1140px] px-6 lg:px-[60px]">
          <SectionHeader
            tag="02 — Experience"
            title={
              <>
                Operating in the real world.
                <br />
                <em className="text-[var(--accent)]">Measured in outcomes.</em>
              </>
            }
            subtitle="Roles where accuracy, speed, and systems discipline matter — and where I’ve shipped automation and analytics that teams rely on."
          />

          <ExperienceTimeline />
        </div>
      </section>

      <section id="projects" className="border-b border-[var(--border)] bg-white">
        <div className="mx-auto max-w-[1140px] px-6 lg:px-[60px]">
          <SectionHeader
            tag="03 — Projects"
            title={
              <>
                CRE tooling,
                <br />
                <em className="text-[var(--accent)]">built with intent.</em>
              </>
            }
            subtitle="Market research, underwriting reps, and practical analysis artifacts — designed to map to real commercial work."
          />

          <div className="grid grid-cols-1 gap-5 pb-[72px] lg:grid-cols-3">
            {work
              .filter((c) => c.type.label === 'Project' || c.type.label === 'Future build')
              .map((c) => (
                <div
                  key={c.title}
                  className="stagger-card fade-up overflow-hidden rounded-sm border border-[var(--border)] bg-white transition hover:translate-y-[-3px] hover:border-[var(--accent)] hover:shadow-[0_8px_32px_rgba(0,85,153,0.10)]"
                >
                  <div className={`flex h-[140px] items-center justify-center text-[36px] ${toneToBg(c.tone)}`}>{c.icon}</div>
                  <div className="border-t border-[var(--border-light)] p-6">
                    <div className={`mb-2 font-mono text-[9.5px] uppercase tracking-[0.18em] ${kindToColor(c.type.kind)}`}>
                      {c.type.label}
                    </div>
                    <h3 className="font-serif text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--text)]">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[13px] font-light leading-[1.6] text-[var(--muted)]">{c.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {c.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-sm border border-[var(--border)] px-2 py-[3px] font-mono text-[9.5px] tracking-[0.06em] text-[var(--muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={c.to}
                      className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--accent)] transition hover:gap-2.5"
                    >
                      {c.cta} <span>→</span>
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-white">
        <div className="mx-auto max-w-[1140px] px-6 lg:px-[60px]">
          <SectionHeader
            tag="03 — Contact"
            title={
              <>
                Let’s connect
                <br />
                <em className="text-[var(--accent)]">with intent.</em>
              </>
            }
            subtitle="Open to high-signal roles where analytics, systems, and business execution matter."
          />

          <div className="grid grid-cols-1 gap-10 pb-20 lg:grid-cols-2 lg:gap-16">
            <div className="fade-up">
              <p className="mb-10 text-[16px] font-light leading-[1.8] text-[var(--muted)]">
                I’m targeting roles that are directly relevant to <strong className="font-medium text-[var(--text)]">commercial real estate</strong> —{' '}
                <strong className="font-medium text-[var(--text)]">CRE analyst</strong>,{' '}
                <strong className="font-medium text-[var(--text)]">acquisitions / underwriting support</strong>,{' '}
                <strong className="font-medium text-[var(--text)]">asset management analytics</strong>, and{' '}
                <strong className="font-medium text-[var(--text)]">operations + analytics</strong> roles at CRE-adjacent businesses. If your team needs someone
                who can tighten the data, automate the reporting, and improve decision speed, I’m interested.
              </p>

              <div className="flex flex-col gap-3.5">
                {[
                  { icon: '✉️', label: 'Email', value: 'kimgreycin@gmail.com', href: 'mailto:kimgreycin@gmail.com' },
                  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/greycinkim', href: 'https://www.linkedin.com/in/greycinkim/' },
                  { icon: '💻', label: 'GitHub', value: 'github.com/GreycinKim', href: 'https://github.com/GreycinKim' },
                  { icon: '📄', label: 'Resume', value: 'Replace with PDF link', href: '#' },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center gap-3.5 rounded-sm border border-[var(--border)] px-4 py-3.5 transition hover:border-[var(--accent)] hover:bg-[var(--accent-light)]"
                  >
                    <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[4px] bg-[var(--accent-light)] text-[15px]">
                      {l.icon}
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">{l.label}</div>
                      <div className="text-[13.5px] font-medium text-[var(--text)]">{l.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}

function ContactForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')

    const subject = encodeURIComponent(`Portfolio inquiry — ${name || 'Hello'}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:kimgreycin@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={onSubmit} className="fade-up">
      <div className="mb-4">
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--muted)]">Name</label>
        <input
          name="name"
          type="text"
          className="w-full rounded-sm border border-[var(--border)] bg-[var(--paper)] px-4 py-3 text-[14.5px] font-light text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:bg-white"
          placeholder="Your name"
          autoComplete="name"
        />
      </div>
      <div className="mb-4">
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--muted)]">Email</label>
        <input
          name="email"
          type="email"
          className="w-full rounded-sm border border-[var(--border)] bg-[var(--paper)] px-4 py-3 text-[14.5px] font-light text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:bg-white"
          placeholder="your@email.com"
          autoComplete="email"
          required
        />
      </div>
      <div className="mb-4">
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--muted)]">Message</label>
        <textarea
          name="message"
          className="min-h-[120px] w-full resize-y rounded-sm border border-[var(--border)] bg-[var(--paper)] px-4 py-3 text-[14.5px] font-light text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:bg-white"
          placeholder="Tell me about the role, the context, and what you’re optimizing for."
          required
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-sm bg-[var(--accent)] py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#00477d]"
      >
        Send Message
      </button>
    </form>
  )
}

type TimelineItem = {
  role: string
  org: string
  orgHref?: string
  when: string
  where: string
  bullets: string[]
  tech?: string[]
}

function ExperienceTimeline() {
  const items: TimelineItem[] = [
    {
      role: 'Operations & Data Analyst Intern',
      org: 'West Pak Solutions',
      when: 'Jun 2025 — Dec 2025',
      where: 'Anaheim, CA · Hybrid',
      bullets: [
        'Automated reporting workflows using SQL and Python, reducing manual processing time by 70%+.',
        'Developed Power BI and Tableau dashboards tracking 12,000+ SKUs to improve inventory and revenue visibility.',
        'Analyzed purchasing and sales data to support demand forecasting and cost optimization.',
        'Improved data integrity by bridging communication across sales, warehouse, and procurement.',
        'Managed e-commerce integrations (Amazon, Shopify, ShipStation), eliminating pipeline inconsistencies.',
      ],
      tech: ['SQL', 'Python', 'Power BI', 'Tableau', 'Excel', 'PostgreSQL', 'NetSuite', 'APIs'],
    },
    {
      role: 'Data Administrator',
      org: 'Neoflam America',
      when: 'Aug 2023 — May 2025',
      where: 'Lake Forest, CA',
      bullets: [
        'Managed master data for 8,000+ SKUs in NetSuite supporting operations and accounting.',
        'Engineered SQL and Excel reports to evaluate vendor performance and streamline inventory valuation.',
        'Reduced inventory discrepancies by 35% through audit, reconciliation, and targeted process fixes.',
        'Standardized reporting processes to maintain consistency for executive decision-making.',
      ],
      tech: ['NetSuite', 'SQL', 'Excel', 'Operations'],
    },
  ]

  return (
    <div className="fade-up pb-[72px]">
      <div className="rounded-sm border border-[var(--border)] bg-white p-6 shadow-[0_16px_48px_rgba(26,25,22,0.08)] md:p-8">
        <div className="relative">
          {/* vertical track */}
          <div className="absolute left-[11px] top-2 h-[calc(100%-8px)] w-px bg-[var(--border)]" />

          <div className="space-y-10">
            {items.map((it) => (
              <div key={`${it.org}-${it.role}`} className="relative pl-10">
                {/* node */}
                <div className="absolute left-[4px] top-[6px] h-[14px] w-[14px] rounded-full border border-[var(--accent)] bg-white">
                  <div className="absolute left-1/2 top-1/2 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]" />
                </div>

                <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                  <div className="min-w-0">
                    <div className="text-[18px] font-semibold text-[var(--text)]">{it.role}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[13px] text-[var(--muted)]">
                      <span className="text-[var(--accent)]">{it.org}</span>
                      <span className="text-[var(--border)]">•</span>
                      <span>{it.where}</span>
                    </div>
                  </div>
                  <div className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {it.when}
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-[13px] leading-[1.7] text-[var(--muted)]">
                  {it.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {it.tech?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {it.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-sm border border-[var(--border)] bg-[var(--paper)] px-2 py-[3px] font-mono text-[10px] tracking-[0.06em] text-[var(--muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
