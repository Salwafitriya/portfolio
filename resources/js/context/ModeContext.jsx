import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ModeContext = createContext();

const STORAGE_KEY = 'portfolio-mode';
const MODES = { OCEAN: 'ocean', SURFACE: 'surface' };

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

export function ModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return MODES.OCEAN;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === MODES.SURFACE ? MODES.SURFACE : MODES.OCEAN;
  });

  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = mode;
    // Keeps existing dark: utility classes consistent during the transition.
    root.classList.toggle('dark', mode === MODES.OCEAN);
    window.localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const value = useMemo(
    () => ({
      mode,
      setMode,
      isOcean: mode === MODES.OCEAN,
      isSurface: mode === MODES.SURFACE,
      toggleMode: () => setMode((prev) => (prev === MODES.OCEAN ? MODES.SURFACE : MODES.OCEAN)),
      reducedMotion,
      immersive: mode === MODES.OCEAN && !reducedMotion,
    }),
    [mode, reducedMotion]
  );

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export function useMode() {
  const context = useContext(ModeContext);
  if (!context) throw new Error('useMode must be used within a ModeProvider');
  return context;
}

/** Single gate for every animated layer in the app. */
export function useMotionPrefs() {
  const { immersive, reducedMotion, mode } = useMode();
  return { animate: immersive, immersive, reducedMotion, mode };
}
