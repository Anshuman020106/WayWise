import './Navbar.css'

function Navbar({ currentPage, onNavigate }) {
  const navLinks = [
    { id: 'plan', label: 'Plan Trip' },
    { id: 'current', label: 'Current Trip' },
    { id: 'memory', label: 'Trip Memory' },
  ]

  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Brand */}
        <div className="navbar__brand" onClick={() => onNavigate('landing')}>
          <span className="material-symbols-outlined fill navbar__logo-icon">explore</span>
          <span className="navbar__logo-text text-headline-lg">WayWise</span>
        </div>

        {/* Search Bar (desktop) */}
        <div className="navbar__search">
          <span className="material-symbols-outlined navbar__search-icon">search</span>
          <input
            type="text"
            className="navbar__search-input text-body-sm"
            placeholder="Search trips..."
          />
        </div>

        {/* Navigation Links */}
        <nav className="navbar__nav">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href="#"
              className={`navbar__link text-label-md ${currentPage === link.id ? 'navbar__link--active' : ''}`}
              onClick={(e) => { e.preventDefault(); onNavigate(link.id) }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* New Trip Button */}
        <button
          className="navbar__cta text-label-md"
          onClick={() => onNavigate('plan')}
        >
          New Trip
        </button>

        {/* Mobile menu */}
        <button className="navbar__mobile-menu" onClick={() => {}}>
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
