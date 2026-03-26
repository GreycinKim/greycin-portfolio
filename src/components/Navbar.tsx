import { NavLink, useLocation, useNavigate } from 'react-router-dom'

const navLinkBase =
  'text-[13.5px] font-medium tracking-[0.04em] uppercase text-[var(--muted)] transition-colors hover:text-[var(--text)]'

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${navLinkBase} ${isActive ? 'text-[var(--text)]' : ''}`.trim()
        }
      >
        {children}
      </NavLink>
    </li>
  )
}

function NavSectionItem({ sectionId, children }: { sectionId: string; children: React.ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <li>
      <button
        type="button"
        className={navLinkBase}
        onClick={() => {
          if (location.pathname !== '/') {
            navigate('/', { state: { scrollTo: sectionId } })
            return
          }
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }}
      >
        {children}
      </button>
    </li>
  )
}

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed inset-x-0 top-0 z-[100] flex h-[var(--nav-h)] items-center justify-between border-b border-[var(--border)] bg-white/95 px-6 backdrop-blur-[12px] lg:px-[60px]">
      <NavLink to="/" className="font-serif text-[20px] font-bold tracking-[-0.01em] text-[var(--text)]">
        Greycin <span className="text-[var(--accent)]">Kim</span>
      </NavLink>

      <ul className="hidden list-none items-center gap-9 md:flex">
        <NavSectionItem sectionId="about">About</NavSectionItem>
        <NavSectionItem sectionId="experience">Experience</NavSectionItem>
        <NavItem to="/projects-gallery">Projects</NavItem>
        <li>
          <button
            type="button"
            className="rounded-sm bg-[var(--accent)] px-5 py-2 text-[13.5px] font-medium uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#00477d]"
            onClick={() => {
              if (location.pathname !== '/') {
                navigate('/', { state: { scrollTo: 'contact' } })
                return
              }
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            Contact
          </button>
        </li>
      </ul>
    </nav>
  )
}

