import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, Menu, Search, X } from 'lucide-react';
import { useBook } from '../context/BookContext';

export const Navbar: React.FC = () => {
  const { data, completedChapters, setSearchOpen, setProgressOpen } = useBook();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalChapters = data?.book.stats.chapters || 39;
  const pct = Math.round((completedChapters.length / totalChapters) * 100);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand-mark" id="nav-brand-home" onClick={() => setMobileOpen(false)}>
            <img src="/favicon.svg" alt="" className="brand-mark__icon" />
            <span className="brand-mark__text">
              <span className="brand-mark__title">Cultivating Human Potential</span>
              <span className="brand-mark__author">in the Age of AI · Satya Gunampalli</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}>
              Overview
            </NavLink>
            <NavLink
              to="/chapter/ch-01-the-world-is-changing-faster-than-our-mental-models"
              className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}
            >
              Read Book
            </NavLink>
            <NavLink to="/studio" className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}>
              Action Studio
            </NavLink>
            <NavLink to="/appendices" className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}>
              Appendices A–T
            </NavLink>
            <NavLink
              to="/front-matter/author-note"
              className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}
            >
              Frameworks
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              id="btn-open-search"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search chapters, appendices, and tools"
            >
              <Search size={15} />
              <span>Search</span>
              <span className="kbd">⌘K</span>
            </button>

            <button
              type="button"
              id="btn-open-progress"
              className="progress-chip"
              onClick={() => setProgressOpen(true)}
              aria-label="Open reading progress and bookmarks"
            >
              <BookOpen size={15} color="#0D9488" />
              <span>
                {completedChapters.length}/{totalChapters}
              </span>
              <span className="progress-chip__bar" aria-hidden="true">
                <span className="progress-chip__fill" style={{ width: `${pct}%` }} />
              </span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-nav-drawer">
          <NavLink to="/" end className="site-nav__link" onClick={() => setMobileOpen(false)}>
            Overview
          </NavLink>
          <NavLink
            to="/chapter/ch-01-the-world-is-changing-faster-than-our-mental-models"
            className="site-nav__link"
            onClick={() => setMobileOpen(false)}
          >
            Read Book (39 Chapters)
          </NavLink>
          <NavLink to="/studio" className="site-nav__link" onClick={() => setMobileOpen(false)}>
            Action Studio (4 Live Tools)
          </NavLink>
          <NavLink to="/appendices" className="site-nav__link" onClick={() => setMobileOpen(false)}>
            Practical Appendices A–T
          </NavLink>
          <NavLink
            to="/front-matter/author-note"
            className="site-nav__link"
            onClick={() => setMobileOpen(false)}
          >
            Author&apos;s Note &amp; Signature Frameworks
          </NavLink>
        </div>
      )}
    </>
  );
};
