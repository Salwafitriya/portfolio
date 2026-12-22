import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaDownload, FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';
import { useMode } from '../context/ModeContext';
import { navItems, cvUrl, contact } from '../data/site';

export default function HeaderNavbar({ onOpenCommand }) {
  const { mode, setMode, reducedMotion } = useMode();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const measure = () => {
      frame.current = 0;
      setScrolled(window.scrollY > 28);
      if (location.pathname !== '/') return;
      const target = window.innerHeight * 0.35;
      for (const item of [...navItems].reverse()) {
        for (const id of [item.id, ...item.aliases]) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= target) {
            setActiveSection(item.id);
            return;
          }
        }
      }
      setActiveSection('home');
    };
    const onScroll = () => {
      if (!frame.current) frame.current = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, [location.pathname]);

  const goTo = (id) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const isActive = (item) => activeSection === item.id;

  return (
    <header className={`navbar fixed top-0 left-0 right-0 z-50 border-b ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-8 lg:px-12">
        <a href="#home" onClick={(e) => { e.preventDefault(); goTo('home'); }} className="navbar-brand select-none font-sans text-lg font-black tracking-tight sm:text-xl">
          salwa <span style={{ color: 'var(--accent)' }}>fitriya</span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive(item) ? 'location' : undefined}
              onClick={(e) => { e.preventDefault(); goTo(item.id); }}
              className="rounded-full px-3 py-1.5 text-xs font-semibold transition-colors xl:text-sm"
              style={{
                background: isActive(item) ? 'var(--accent)' : 'transparent',
                color: isActive(item) ? 'var(--on-accent)' : 'var(--nav-text)',
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {onOpenCommand && (
            <button type="button" onClick={onOpenCommand} aria-label="Open command palette" className="navbar-control hidden rounded-full border px-3 py-1 font-mono-tag text-[10px] sm:inline-flex">
              Search <kbd className="ml-1 rounded border px-1 py-0.5 text-[9px]" style={{ borderColor: 'var(--nav-border)' }}>Ctrl K</kbd>
            </button>
          )}

          <div className="navbar-control hidden rounded-full border p-0.5 sm:flex" role="group" aria-label="Viewing mode">
            {[
              { key: 'ocean', label: 'Ocean' },
              { key: 'surface', label: 'Surface' },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={mode === option.key}
                onClick={() => setMode(option.key)}
                className="rounded-full px-2.5 py-1 font-mono-tag text-[10px] uppercase tracking-wider transition-colors"
                style={{
                  background: mode === option.key ? 'var(--accent)' : 'transparent',
                  color: mode === option.key ? 'var(--on-accent)' : 'var(--nav-text)',
                }}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <button type="button" onClick={() => setCvOpen((v) => !v)} aria-expanded={cvOpen} aria-haspopup="true" className="navbar-control inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold sm:px-3.5 sm:py-2">
              <FaDownload size={11} /> <span className="hidden sm:inline">CV</span>
              <FaChevronDown size={9} className={cvOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
            {cvOpen && (
              <div className="navbar-drawer absolute right-0 mt-2 w-52 rounded-2xl border p-2 shadow-xl" onMouseLeave={() => setCvOpen(false)}>
                <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="block rounded-xl px-3 py-2.5 text-xs hover:opacity-70">📄 Curriculum Vitae (PDF)</a>
                <a href={contact.linkedin.href} target="_blank" rel="noopener noreferrer" className="block rounded-xl px-3 py-2.5 text-xs hover:opacity-70">🔗 LinkedIn Profile</a>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation"
            className="navbar-control inline-flex h-9 w-9 items-center justify-center rounded-full border lg:hidden"
          >
            {mobileOpen ? <FaTimes size={14} /> : <FaBars size={14} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="navbar-drawer border-t px-4 py-4 lg:hidden" style={{ background: 'var(--page-bg)' }}>
          <div className="mb-3 flex gap-2 sm:hidden" role="group" aria-label="Viewing mode">
            {['ocean', 'surface'].map((key) => (
              <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)} className={`filter-pill ${mode === key ? 'is-active' : ''}`}>
                {key === 'ocean' ? 'Ocean' : 'Surface'}
              </button>
            ))}
          </div>
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={isActive(item) ? 'location' : undefined} onClick={(e) => { e.preventDefault(); goTo(item.id); }} className="block rounded-xl px-4 py-2.5 text-sm font-semibold" style={{ background: isActive(item) ? 'var(--accent)' : 'transparent', color: isActive(item) ? 'var(--on-accent)' : 'var(--text)' }}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
