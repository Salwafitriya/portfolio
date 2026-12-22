import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaSearch,
  FaFolderOpen,
  FaBriefcase,
  FaCertificate,
  FaMoon,
  FaSun,
  FaBookOpen,
  FaTimes,
  FaArrowRight,
} from 'react-icons/fa';
import projects from '../data/projectsData';
import internships from '../data/internshipsData';
import certifications from '../data/certificationsData';
import activities from '../data/activitiesData';
import { useMode } from '../context/ModeContext';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { mode, setMode } = useMode();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Triggered from parent or global listener
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);

  const items = useMemo(() => {
    const actions = [
      {
        id: 'action-library',
        group: 'Quick Actions',
        title: 'Open Portfolio Library & Recruiter Mode',
        subtitle: 'Fast access to CV, PDFs, and structured credentials',
        icon: FaBookOpen,
        onSelect: () => navigate('/library'),
      },
      {
        id: 'action-mode',
        group: 'Quick Actions',
        title: `Switch to ${mode === 'ocean' ? 'Surface' : 'Ocean'} Mode`,
        subtitle: mode === 'ocean' ? 'Calm, recruiter-friendly reading' : 'Immersive underwater journey',
        icon: mode === 'ocean' ? FaSun : FaMoon,
        onSelect: () => setMode(mode === 'ocean' ? 'surface' : 'ocean'),
      },
      {
        id: 'action-education',
        group: 'Quick Actions',
        title: 'Education & international journey',
        subtitle: 'POLINES · IISMA at P.PORTO',
        icon: FaBookOpen,
        onSelect: () => navigate('/#sunlight'),
      },
      {
        id: 'action-achievements',
        group: 'Quick Actions',
        title: 'All Achievements & Activities',
        subtitle: 'Journeys, competitions, scholarships & community',
        icon: FaCertificate,
        onSelect: () => navigate('/achievements'),
      },
      {
        id: 'action-credentials',
        group: 'Quick Actions',
        title: 'All Verified Credentials',
        subtitle: 'Interactive certificate index',
        icon: FaCertificate,
        onSelect: () => navigate('/certifications'),
      },
    ];

    const projectItems = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects',
      title: p.title,
      subtitle: `${p.category} · ${p.year || ''}`,
      icon: FaFolderOpen,
      onSelect: () => navigate(`/projects/${p.slug}`),
    }));

    const expItems = internships.map((exp) => ({
      id: `exp-${exp.id}`,
      group: 'Experiences',
      title: `${exp.company} — ${exp.role}`,
      subtitle: exp.period,
      icon: FaBriefcase,
      onSelect: () => navigate(`/experiences/${exp.slug || exp.id}`),
    }));

    const certItems = certifications.map((c) => ({
      id: `cert-${c.id}`,
      group: 'Certifications',
      title: c.title,
      subtitle: `${c.issuer} · ${c.date}`,
      icon: FaCertificate,
      onSelect: () => navigate(`/certifications/${c.slug || c.id}`),
    }));

    const achievementItems = activities.map((a) => ({
      id: `ach-${a.id}`,
      group: 'Achievements & Journey',
      title: a.title,
      subtitle: `${a.category} · ${a.date}`,
      icon: FaCertificate,
      onSelect: () => navigate(`/achievements/${a.slug || a.id}`),
    }));

    return [...actions, ...projectItems, ...expItems, ...certItems, ...achievementItems];
  }, [navigate, mode, setMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-[#070D20]/60 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0F172A] border border-sky-200/80 dark:border-sky-500/20 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/10">
              <FaSearch className="text-sky-600 dark:text-sky-400 shrink-0" size={15} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, experiences, certifications, or actions..."
                className="w-full bg-transparent text-sm text-[#070D20] dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Close command palette"
              >
                <FaTimes size={13} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-xs font-mono-tag text-slate-400">
                  No matching results for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.onSelect();
                        onClose();
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-sky-50 dark:hover:bg-sky-500/10 transition-colors group"
                    >
                      <span className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                        <Icon size={13} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-semibold text-[#070D20] dark:text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] font-mono-tag text-slate-500 dark:text-slate-400 truncate">
                          {item.group} · {item.subtitle}
                        </p>
                      </div>
                      <FaArrowRight
                        size={11}
                        className="text-slate-300 dark:text-slate-600 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors shrink-0"
                      />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2 bg-slate-50 dark:bg-[#070D20]/60 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[10px] font-mono-tag text-slate-400">
              <span>Interactive Portfolio 2.0</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
