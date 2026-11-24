import React, { useState, useEffect } from 'react';
import { FaMoon, FaSun, FaDownload, FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Portfolio', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Certification', href: '#certifications', id: 'certifications' },
  { label: 'Activities', href: '#activities', id: 'activities' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function HeaderNavbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cvDropdownOpen, setCvDropdownOpen] = useState(false);

  // Deteksi section yang sedang aktif di viewport
  useEffect(() => {
    const handleScroll = () => {
      // Titik referensi pandangan pengguna (sekitar sepertiga layar dari atas)
      const targetPoint = window.innerHeight * 0.35;

      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Jika batas atas section sudah melewati atau dekat dengan targetPoint
          if (rect.top <= targetPoint) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Trigger pertama kali saat load
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 bg-[#F5F1E8]/90 dark:bg-[#070D20]/90 backdrop-blur-md border-b border-[#E8E2D5] dark:border-white/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">

        {/* ── Brand / Logo ── */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-1 font-sans text-xl sm:text-2xl font-black tracking-tight select-none"
        >
          <span className="text-[#070D20] dark:text-[#FFE34F] transition-colors">salwa</span>
          <span className="text-[#60687E] dark:text-white transition-colors">fitriya</span>
        </a>

        {/* ── Navigation Links (Desktop) ── */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`px-4 py-2 rounded-full text-xs xl:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${isActive
                  ? 'bg-[#070D20] text-[#FFE34F] dark:bg-[#FFE34F] dark:text-[#070D20] shadow-xs'
                  : 'text-[#141B2D]/75 hover:text-[#070D20] dark:text-white/70 dark:hover:text-white hover:bg-[#070D20]/5 dark:hover:bg-white/10'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* ── Right: Download CV & Dark Mode Toggle ── */}
        <div className="flex items-center gap-2.5 sm:gap-3">

          {/* Dropdown / Button Unduh CV */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setCvDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border border-[#E8E2D5] dark:border-white/20 bg-white dark:bg-[#141B2D] text-xs sm:text-sm font-semibold text-[#141B2D] dark:text-white hover:bg-[#FAF7F0] dark:hover:bg-[#1E2638] shadow-xs transition-colors"
            >
              <FaDownload size={12} className="opacity-75" />
              <span>Unduh CV</span>
              <FaChevronDown size={10} className={`opacity-60 transition-transform duration-200 ${cvDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {cvDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-[#141B2D] border border-[#E8E2D5] dark:border-white/15 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                onMouseLeave={() => setCvDropdownOpen(false)}
              >
                <a
                  href="/assets/foto/certificate/SCA511-2306-2508015938-Salwa Fitriyatunnisa.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2.5 text-xs text-[#141B2D] dark:text-white hover:bg-[#F5F1E8] dark:hover:bg-white/10 transition-colors font-medium"
                >
                  📄 Curriculum Vitae (PDF)
                </a>
                <a
                  href="https://www.linkedin.com/in/salwafitriyatunnisa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2.5 text-xs text-[#141B2D] dark:text-white hover:bg-[#F5F1E8] dark:hover:bg-white/10 transition-colors font-medium"
                >
                  🔗 LinkedIn Profile
                </a>
              </div>
            )}
          </div>

          {/* Theme Toggle Button (Light / Dark) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark / Light Mode"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E8E2D5] dark:border-white/20 bg-white dark:bg-[#141B2D] text-[#070D20] dark:text-[#FFE34F] flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition-all"
          >
            {theme === 'dark' ? <FaSun size={15} /> : <FaMoon size={15} />}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="lg:hidden w-9 h-9 rounded-full border border-[#E8E2D5] dark:border-white/20 bg-white dark:bg-[#141B2D] text-[#070D20] dark:text-white flex items-center justify-center transition-colors"
          >
            {mobileMenuOpen ? <FaTimes size={15} /> : <FaBars size={15} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Navigation Drawer ── */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E8E2D5] dark:border-white/10 bg-[#F5F1E8]/95 dark:bg-[#070D20]/95 backdrop-blur-lg px-4 py-4 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                  ? 'bg-[#070D20] text-[#FFE34F] dark:bg-[#FFE34F] dark:text-[#070D20]'
                  : 'text-[#141B2D]/75 dark:text-white/80 hover:bg-[#070D20]/5 dark:hover:bg-white/10'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
