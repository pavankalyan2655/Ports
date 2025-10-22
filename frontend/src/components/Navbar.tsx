import { useMemo, useState } from 'react'
import { ThemeToggle } from './ThemeToggle'
import { useActiveSection } from '../hooks/useActiveSection'
import clsx from 'clsx'

const SECTIONS = ['home', 'about', 'skills', 'projects', 'experience', 'contact']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTIONS)

  const links = useMemo(
    () => SECTIONS.map((id) => ({ id, label: id.charAt(0).toUpperCase() + id.slice(1) })),
    []
  )

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
  }

  return (
    <nav
      className="navbar"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 72, zIndex: 40,
        background: 'color-mix(in srgb, var(--bg) 80%, transparent)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid color-mix(in srgb, var(--text) 12%, transparent)'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} style={{ fontWeight: 800, letterSpacing: 0.5 }}>Spring Boot Portfolio</a>
        <div className="desktop" style={{ display: 'none', gap: 16, alignItems: 'center' }}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => handleNavClick(e, l.id)}
              className={clsx('nav-link', active === l.id && 'active')}
              style={{ padding: '8px 10px', borderRadius: 999 }}>
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
        <button className="menu-button btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu">
          Menu
        </button>
      </div>
      {/* Mobile menu */}
      <div id="mobile-menu" style={{ display: open ? 'block' : 'none', borderTop: '1px solid color-mix(in srgb, var(--text) 10%, transparent)' }}>
        <div className="container" style={{ display: 'grid', gap: 8, padding: '12px 0' }}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => handleNavClick(e, l.id)} className={clsx(active === l.id && 'active')} style={{ padding: 10, borderRadius: 10 }}>
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
      <style>{`
        @media (min-width: 900px) {
          .desktop { display: inline-flex !important; }
          .menu-button { display: none; }
        }
        .nav-link { color: var(--muted); }
        .nav-link.active { color: var(--accent); background: color-mix(in srgb, var(--accent) 14%, transparent); }
      `}</style>
    </nav>
  )
}
