import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { zones } from '../data/site';

const DepthContext = createContext();

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function mixRgb(from, to, t) {
  return from.map((channel, i) => Math.round(channel + (to[i] - channel) * t));
}

const rgb = (channels) => `rgb(${channels.join(', ')})`;

function relativeLuminance([r, g, b]) {
  const linear = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function sampleDepth(progress, previousInk = 'dark') {
  let index = 0;
  while (index < zones.length - 2 && progress > zones[index + 1].at) index += 1;

  const from = zones[index];
  const to = zones[index + 1];
  const span = to.at - from.at || 1;
  const t = clamp((progress - from.at) / span, 0, 1);
  const ease = t * t * (3 - 2 * t);

  const top = mixRgb(hexToRgb(from.top), hexToRgb(to.top), ease);
  const bottom = mixRgb(hexToRgb(from.bottom), hexToRgb(to.bottom), ease);
  const glow = mixRgb(hexToRgb(from.glow), hexToRgb(to.glow), ease);
  const average = mixRgb(top, bottom, 0.45);
  const luminance = relativeLuminance(average);

  // Hysteresis avoids ink flicker at the exact light/dark boundary.
  const ink = luminance > 0.23 ? 'dark' : luminance < 0.19 ? 'light' : previousInk;

  return {
    zone: ease < 0.5 ? from : to,
    ink,
    top: rgb(top),
    bottom: rgb(bottom),
    glow: rgb(glow),
    meters: Math.round(from.meters + (to.meters - from.meters) * ease),
    rayOpacity: clamp(1 - progress * 2.1, 0, 1),
    particleOpacity: clamp(0.18 + progress * 0.6, 0.18, 0.78),
  };
}

export function DepthProvider({ children }) {
  const { pathname } = useLocation();
  const [state, setState] = useState(() => ({ progress: 0, ink: 'dark' }));
  const frame = useRef(0);
  const inkRef = useRef('dark');

  useEffect(() => {
    const measure = () => {
      frame.current = 0;
      const doc = document.documentElement;
      const scrollable = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const next = clamp(window.scrollY / scrollable, 0, 1);
      const sample = sampleDepth(next, inkRef.current);
      inkRef.current = sample.ink;

      const root = document.documentElement;
      root.style.setProperty('--depth', next.toFixed(4));
      root.style.setProperty('--ocean-top', sample.top);
      root.style.setProperty('--ocean-bottom', sample.bottom);
      root.style.setProperty('--ocean-glow', sample.glow);
      root.style.setProperty('--ray-opacity', sample.rayOpacity.toFixed(3));
      root.style.setProperty('--particle-opacity', sample.particleOpacity.toFixed(3));
      root.style.setProperty('--parallax-slow', (next * -36).toFixed(1) + 'px');
      root.style.setProperty('--parallax-mid', (next * -78).toFixed(1) + 'px');
      root.style.setProperty('--parallax-fast', (next * -130).toFixed(1) + 'px');
      root.dataset.zone = sample.zone.key;
      root.dataset.ink = sample.ink;
      setState({ progress: next, ink: sample.ink });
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
      frame.current = 0;
    };
  }, []);

  useEffect(() => {
    // Detail routes start at the top of the dive again.
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const id = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  const value = useMemo(() => {
    const sample = sampleDepth(state.progress, state.ink);
    return { progress: state.progress, ...sample, zones };
  }, [state]);

  return <DepthContext.Provider value={value}>{children}</DepthContext.Provider>;
}

export function useDepth() {
  const context = useContext(DepthContext);
  if (!context) throw new Error('useDepth must be used within a DepthProvider');
  return context;
}
