import { useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'What We Do' },
  { href: '#case-study', label: 'Case Study' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-text">
            Notewell <span className="brand-sub">Technology Solutions</span>
          </span>
        </a>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Work With Us
          </a>
        </nav>
      </div>
    </header>
  )
}
