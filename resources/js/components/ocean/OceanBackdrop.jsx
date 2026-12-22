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
      <div className="ocean-vignette" />
    </div>
  );
}
