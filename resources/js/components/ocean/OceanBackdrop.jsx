import React from 'react';
import { useMotionPrefs } from '../../context/ModeContext';
import LightRays from './LightRays';
import ParticleField from './ParticleField';

/**
 * One fixed world behind every section. Colour is driven by CSS variables
 * written by DepthContext, so there is a single continuous dive — no
 * per-section background swaps.
 */
export default function OceanBackdrop() {
  const { animate } = useMotionPrefs();

  return (
    <div className="ocean-backdrop" aria-hidden="true">
      <div className="ocean-water" />
      <div className="ocean-glow" />
      {animate && (
        <>
          <LightRays />
          <ParticleField />
        </>
      )}
      <div className="ocean-caustics" />
      <svg className="ocean-ribbons" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <path d="M-80 260 C260 160 460 360 760 250 C1060 140 1260 320 1520 210" />
        <path d="M-80 620 C240 520 480 720 780 610 C1080 500 1280 680 1520 570" />
      </svg>
      <svg className="ocean-seabed" viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0 190 C180 140 320 210 520 176 C720 142 900 206 1120 166 C1260 140 1360 180 1440 164 L1440 260 L0 260 Z" />
        <path d="M0 224 C220 190 420 242 660 214 C900 186 1140 236 1440 204 L1440 260 L0 260 Z" />
      </svg>
      <div className="ocean-vignette" />
    </div>
  );
}
