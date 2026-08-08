import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, BUSINESS } from '../data';
import logoImg from '../assets/logo.png';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is in view
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="container">
          {/* Logo */}
          <a href="#home" className="nav-logo" onClick={closeMenu} aria-label="PERFECT exclusive salon for men go to home">
            <img src={logoImg} alt="PERFECT exclusive salon for men logo" className="nav-logo-img" />
            <div className="nav-logo-text">
              <span className="nav-logo-name">PERFECT</span>
              <span className="nav-logo-tag">exclusive salon for men</span>
            </div>
          </a>

          {/* Desktop nav links */}
          <ul className="nav-links" role="list">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-link${activeSection === sectionId ? ' active' : ''}`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="nav-cta"
            aria-label={`Call us at ${BUSINESS.phone}`}
          >
            <Phone size={15} />
            Call Now
          </a>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu backdrop */}
      {menuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile menu */}
      <div
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu-brand">PERFECT exclusive salon for men</div>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-link"
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
        <a
          href={`tel:${BUSINESS.phoneRaw}`}
          className="mobile-cta"
          onClick={closeMenu}
          aria-label={`Call us at ${BUSINESS.phone}`}
        >
          <Phone size={18} />
          Call Now
        </a>
      </div>
    </>
  );
}
