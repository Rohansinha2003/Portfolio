import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { site } from '~/data/site'
import { lockScroll, scrollToId } from './motion'

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
  `Hi ${site.firstName}, I'd like to chat about a role`,
)}`

const sections = [
  { hash: 'work', label: 'Work' },
  { hash: 'experience', label: 'Experience' },
  { hash: 'about', label: 'About' },
  { hash: 'ask', label: 'Ask' },
]

function SectionLink({
  hash,
  className,
  onNavigate,
  children,
}: {
  hash: string
  className: string
  onNavigate?: () => void
  children: ReactNode
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const onClick = (e: MouseEvent) => {
    onNavigate?.()
    if (pathname === '/') {
      e.preventDefault()
      scrollToId(hash)
    }
  }
  return (
    <Link to="/" hash={hash} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`header ${scrolled && !open ? 'is-scrolled' : ''}`}>
        <div className="container header-row">
          <div className="header-brand">
            <Link to="/" className="fade-link">
              {site.name}
            </Link>
            <span className="muted hide-sm">{site.role}</span>
          </div>
          <nav className="header-nav" aria-label="Main">
            {sections.map((s) => (
              <SectionLink key={s.hash} hash={s.hash} className="ulink nav-link">
                {s.label}
              </SectionLink>
            ))}
            <Link to="/resume" className="ulink nav-link" activeProps={{ className: 'is-active' }}>
              Résumé
            </Link>
            <a className="pill pill-solid" href={mailto}>
              Get in touch
            </a>
          </nav>
          <button
            type="button"
            className={`burger ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`menu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="menu-cols" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ transitionDelay: `${(open ? i : 3 - i) * 60}ms` }} />
          ))}
        </div>
        <div className="menu-body">
          <nav className="menu-nav">
            {sections.map((s, i) => (
              <SectionLink key={s.hash} hash={s.hash} className="menu-link" onNavigate={close}>
                <span style={{ transitionDelay: `${200 + i * 60}ms` }}>{s.label}</span>
              </SectionLink>
            ))}
            <Link to="/resume" className="menu-link" onClick={close}>
              <span style={{ transitionDelay: '380ms' }}>Résumé</span>
            </Link>
            <Link to="/side-quest" className="menu-link" onClick={close}>
              <span style={{ transitionDelay: '440ms' }}>Side quest</span>
            </Link>
            <div className="menu-cta" style={{ transitionDelay: '500ms' }}>
              <a className="pill pill-solid pill-lg" href={mailto}>
                Get in touch
              </a>
            </div>
          </nav>
          <div className="menu-foot">
            <a href={`mailto:${site.email}`} className="grad-text menu-email">
              {site.email}
            </a>
            <span className="muted">{site.city}, India</span>
          </div>
        </div>
      </div>
    </>
  )
}
