import { useEffect, useState } from 'react';
import { Menu, X, Terminal, Search } from 'lucide-react';
import { profile } from '../data/profile';

export default function Navbar({ onOpenPalette }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = profile.navLinks.map((link) => link.href.slice(1));
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label={`${profile.name} Home`}>
          <span className="navbar__logo-icon">
            <Terminal size={18} />
          </span>
          <span className="navbar__brand-text">
            {profile.brand.replace('.', '')}
            <span className="text-gradient">.</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          {profile.navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            title="Quick Command Palette (Ctrl+K)"
          >
            <Search size={14} />
            <span className="cmd-trigger__text">Search</span>
            <kbd className="cmd-trigger__kbd">Ctrl K</kbd>
          </button>

          <a href="#contact" className="btn btn--sm btn--primary navbar__cta">
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}>
        <nav className="mobile-menu__nav" aria-label="Mobile Navigation">
          {profile.navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className={`mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPalette?.();
            }}
            className="btn btn--secondary mobile-menu__cta"
          >
            <Search size={16} />
            Quick Command Palette
          </button>
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="btn btn--primary mobile-menu__cta"
          >
            Contact Me
          </a>
        </nav>
      </div>
    </header>
  );
}
