import { useEffect, useMemo, useState } from 'react'
import './Navbar.css'

type NavItem = {
  id: string
  label: string
}

const navItems: NavItem[] = [
  { id: 'home', label: 'home' },
  { id: 'expertise', label: 'expertise' },
  { id: 'work', label: 'work' },
  { id: 'experience', label: 'experience' },
  { id: 'contact', label: 'contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const items = useMemo(
    () =>
      navItems.map((item, index) => ({
        ...item,
        number: String(index + 1).padStart(2, '0'),
        href: `#${item.id}`,
      })),
    [],
  )

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Primary">
        <a className="navbar__brand" href="#home" aria-label="Go to home">
          <span className="navbar__brandText">IoanB.</span>
          <span className="navbar__brandCaret" aria-hidden="true">
            _
          </span>
        </a>

        <button
          className="navbar__menuButton"
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="navbar__menuIcon" aria-hidden="true" />
        </button>

        <ul className="navbar__links" data-open={isOpen ? 'true' : 'false'}>
          {items.map((item) => (
            <li key={item.id} className="navbar__item">
              <a
                className="navbar__link"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                <span className="navbar__linkNumber">{item.number}</span>
                <span className="navbar__linkSep" aria-hidden="true">
                  //
                </span>
                <span className="navbar__linkLabel">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div
          className="navbar__backdrop"
          data-open={isOpen ? 'true' : 'false'}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      </nav>
    </header>
  )
}
