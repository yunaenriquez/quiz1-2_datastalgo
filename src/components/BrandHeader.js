import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navigationItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function BrandHeader({ bagCount }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header>
      <div className="announcement-bar">
        Everyday pieces. A little more room to be you.
      </div>
      <nav className="navbar navbar-expand-lg site-navbar" aria-label="Main navigation">
        <div className="container site-navbar-inner">
          <Link className="navbar-brand brand-wordmark" to="/" onClick={closeMenu}>
            richboyz<span className="brand-period">.</span>
          </Link>
          <button
            className="navbar-toggler menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span className="menu-toggle-lines" aria-hidden="true" />
          </button>
          <div
            className={`navbar-collapse${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
          >
            <div className="navbar-nav site-nav-links">
              {navigationItems.map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                  end={item.to === '/'}
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <Link
              className="bag-link"
              to="/bag"
              aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            >
              Bag <span className="bag-count">{bagCount}</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default BrandHeader
