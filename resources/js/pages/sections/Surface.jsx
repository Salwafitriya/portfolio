import React from 'react';
import { FaArrowDown } from 'react-icons/fa6';
import CinematicText from '../../components/ui/CinematicText';
import Reveal from '../../components/ui/Reveal';

const CAUSTICS = [
  { left: '8%', width: '13%', duration: '22s', delay: '0s' },
  { left: '34%', width: '9%', duration: '27s', delay: '-9s' },
  { left: '62%', width: '15%', duration: '24s', delay: '-14s' },
  { left: '84%', width: '8%', duration: '30s', delay: '-5s' },
];

/** Zone 00 — a cinematic opening in open water, with no background photograph. */
export default function Surface() {
  return (
    <section id="home" className="surface-hero" aria-labelledby="home-title">
      <div className="surface-hero-light" aria-hidden="true" />

      <div className="surface-caustics" aria-hidden="true">
        {CAUSTICS.map((c) => (
          <span
            key={c.left}
            className="hero-caustic"
            style={{ left: c.left, width: c.width, animationDuration: c.duration, animationDelay: c.delay }}
          />
        ))}
      </div>

      <svg className="hero-waves" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,96 C240,40 420,150 720,104 C1020,58 1200,148 1440,90 L1440,220 L0,220 Z" fill="rgba(255,255,255,0.24)" />
        <path d="M0,148 C280,100 480,196 780,152 C1080,108 1260,190 1440,142 L1440,220 L0,220 Z" fill="rgba(56,189,248,0.14)" />
      </svg>

      <div className="surface-hero-inner">
        <CinematicText as="h1" id="home-title" className="surface-title" lines={['Beyond the surface.']} />

        <Reveal delay={140}>
          <p className="surface-name">Salwa Fitriyatunnisa</p>
          <p className="surface-positioning">Technology · Business · Data</p>
          <div className="surface-actions">
            <a className="btn-primary hero-cta" href="#about">
              Begin the dive <FaArrowDown size={13} />
              <span className="hero-ripple" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="surface-scroll" aria-hidden="true">
        Descend
        <span />
      </div>
    </section>
  );
}
