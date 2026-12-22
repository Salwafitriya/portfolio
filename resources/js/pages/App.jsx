import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HeaderNavbar from '../components/HeaderNavbar';
import CommandPalette from '../components/CommandPalette';
import OceanBackdrop from '../components/ocean/OceanBackdrop';
import DepthIndicator from '../components/ocean/DepthIndicator';
import DocumentMeta from '../components/seo/DocumentMeta';
import { useMode } from '../context/ModeContext';
import Surface from './sections/Surface';
import SunlightZone from './sections/SunlightZone';
import TwilightZone from './sections/TwilightZone';
import MidnightZone from './sections/MidnightZone';
import DeepZone from './sections/DeepZone';
import Abyss from './sections/Abyss';

const ProjectDetail = lazy(() => import('./ProjectDetail'));
const ExperienceDetail = lazy(() => import('./ExperienceDetail'));
const CertificationDetail = lazy(() => import('./CertificationDetail'));
const ActivityDetail = lazy(() => import('./ActivityDetail'));
const Achievements = lazy(() => import('./Achievements'));
const Certifications = lazy(() => import('./Certifications'));
const Library = lazy(() => import('./Library'));

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center font-mono-tag text-xs" style={{ color: 'var(--accent)' }}>
    Descending…
  </div>
);

function PortfolioPage() {
  return (
    <div className="app-shell">
      <HeaderNavbar />
      <Surface />
      <SunlightZone />
      <TwilightZone />
      <MidnightZone />
      <DeepZone />
      <Abyss />
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const [cmdOpen, setCmdOpen] = useState(false);
  const { isSurface } = useMode();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.replace('#', ''));
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const t1 = window.setTimeout(scroll, 60);
    const t2 = window.setTimeout(scroll, 320);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [location]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <OceanBackdrop />
      <DepthIndicator />
      <DocumentMeta />
      <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />

      <div id="main-content">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: isSurface ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: isSurface ? 0 : -8 }}
            transition={{ duration: isSurface ? 0.12 : 0.32, ease: 'easeOut' }}
          >
            <Suspense fallback={<RouteFallback />}>
              <Routes location={location}>
                <Route path="/" element={<PortfolioPage />} />
                <Route path="/internship" element={<div className="app-shell"><HeaderNavbar /><TwilightZone /></div>} />
                <Route path="/experiences/:slug" element={<ExperienceDetail />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/certifications/:slug" element={<CertificationDetail />} />
                <Route path="/activities" element={<Achievements />} />
                <Route path="/activities/:slug" element={<ActivityDetail />} />
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/achievements/:slug" element={<ActivityDetail />} />
                <Route path="/library" element={<Library />} />
                <Route path="*" element={<PortfolioPage />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
