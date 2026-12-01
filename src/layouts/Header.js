import React, { useContext, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { ScrollContext } from '../context/ScrollContext';
import { cvLink } from '../mock/profile';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ darkModeEnabled, toggleMode }) {
  const { isScroll, jumpToTop } = useContext(ScrollContext);
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = router.pathname === '/';

  const sectionHref = (href) => (isHome ? href : `/${href}`);

  const handleNavigation = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav
        aria-label="Main navigation"
        className={`site-nav ${isScroll ? 'site-nav-scrolled' : ''}`}
      >
        <Link href="/" onClick={() => { handleNavigation(); if (isHome) jumpToTop(); }} className="site-brand" aria-label="John Ughiovhe home">
          JU<span>.</span>
        </Link>

        <div className={`site-nav-links ${menuOpen ? 'site-nav-links-open' : ''}`}>
          {NAV_ITEMS.map(({ label, href }) => (
            <Link key={label} href={sectionHref(href)} onClick={handleNavigation}>
              {label}
            </Link>
          ))}
        </div>

        <div className="site-nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleMode}
            aria-label={`Switch to ${darkModeEnabled ? 'light' : 'dark'} theme`}
            title={`Switch to ${darkModeEnabled ? 'light' : 'dark'} theme`}
          >
            <span aria-hidden="true">{darkModeEnabled ? '☼' : '☾'}</span>
          </button>
          <a href={cvLink} download="John-Ughiovhe-CV.pdf" className="resume-button">
            Résumé <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? '×' : '☰'}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

Header.propTypes = {
  darkModeEnabled: PropTypes.bool,
  toggleMode: PropTypes.func,
};
