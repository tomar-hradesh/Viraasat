import React, { useEffect, useState } from 'react';
import { Wordmark } from './Wordmark';

export function Navbar({ mode = 'menu', backHref = '/', backLabel = 'Back to the journey', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (event, to) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(to);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="header-brand-link"
          href="/"
          aria-label="Virasat home"
          onClick={(e) => handleNavClick(e, '/')}
        >
          <Wordmark variant="header" showEmblem />
        </a>

        {mode === 'menu' ? (
          <button
            type="button"
            className="menu-toggle-btn"
            aria-expanded={menuOpen}
            aria-controls="site-menu-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        ) : (
          <a
            className="header-back-link"
            href={backHref}
            onClick={(e) => handleNavClick(e, backHref)}
          >
            {backLabel}
          </a>
        )}
      </div>

      {mode === 'menu' && menuOpen && (
        <nav id="site-menu-drawer" className="menu-drawer" aria-label="Primary navigation">
          <div className="container menu-drawer-inner">
            <a
              className="menu-link"
              href="/#journey"
              onClick={(e) => handleNavClick(e, '/#journey')}
            >
              The journey
            </a>
            <a
              className="menu-link"
              href="/about"
              onClick={(e) => handleNavClick(e, '/about')}
            >
              About Virasat
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
