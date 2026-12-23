import React, { useEffect, useRef } from 'react';
import { FaArrowDown } from 'react-icons/fa6';
import { useMode } from '../../context/ModeContext';
import CinematicText from '../../components/ui/CinematicText';
import Reveal from '../../components/ui/Reveal';
import RetroSubmarine from '../../components/ocean/RetroSubmarine';
import ExpeditionPolaroid from '../../components/ocean/ExpeditionPolaroid';

/** Zone 00 — an art-directed, layered opening in surface water. */
export default function Surface() {
  const heroRef = useRef(null);
  const { reducedMotion } = useMode();

  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const node = heroRef.current;
    if (!node) return undefined;
    let frame = 0;
    const onMove = (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        node.style.setProperty('--cursor-x', x.toFixed(3));
        node.style.setProperty('--cursor-y', y.toFixed(3));
      });
    };
    node.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      node.removeEventListener('pointermove', onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <section id="home" ref={heroRef} className="surface-hero" aria-labelledby="home-title">
      {/* Background layer: oversized condensed wordmark + water ribbons */}
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-wordmark">Portfolio</span>
        <svg className="hero-ribbon hero-ribbon-back" viewBox="0 0 1440 420" preserveAspectRatio="none">
          <path d="M-80 240 C220 120 420 320 720 210 C1020 100 1220 280 1520 170" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M-80 288 C220 168 420 368 720 258 C1020 148 1220 328 1520 218" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>

      {/* Middle ground: floating expedition memories + central submarine */}
      <div className="hero-stage">
        {/* <ExpeditionPolaroid
          className="hero-polaroid hero-polaroid-1"
          src="/assets/foto/salwa-foto.webp"
          alt="Salwa in front of Clérigos Tower, Porto"
          caption="Porto"
          note="Clérigos Tower"
          to="#sunlight"
          eager
        /> */}
        {/* <ExpeditionPolaroid
          className="hero-polaroid hero-polaroid-2"
          src="/assets/foto/IISMA.webp"
          alt="IISMA students at ISEP, Porto"
          caption="ISEP · Porto"
          note="IISMA exchange"
          to="/achievements/iisma-porto-global-ict"
          eager
        />
        <ExpeditionPolaroid
          className="hero-polaroid hero-polaroid-3"
          src="/assets/foto/ACN.webp"
          alt="Salwa at Accenture Indonesia"
          caption="Accenture"
          note="SAP MM"
          to="#twilight"
        />
        <ExpeditionPolaroid
          className="hero-polaroid hero-polaroid-4"
          src="/assets/foto/NGI.webp"
          alt="Salwa with the NGI team"
          caption="NGI"
          note="Full stack"
          to="#twilight"
        />

        <div className="hero-submarine-wrap">
          <RetroSubmarine className="hero-submarine" />
        </div>

        <ExpeditionPolaroid
          className="hero-polaroid hero-polaroid-5"
          src="/assets/foto/GDSC.webp"
          alt="GDSC community workshop"
          caption="GDSC"
          note="Community"
          to="#deep"
        /> */}
      </div>

      {/* Foreground: hero lockup + bubbles */}
      <div className="surface-hero-inner">
        <div className="hero-stamp" aria-hidden="true">
          <span>00 / Dive log</span>
          <em>the expedition</em>
        </div>

        <CinematicText as="h1" id="home-title" className="surface-title" lines={['Beyond the surface.']} />

        <Reveal delay={120}>
          <p className="surface-name">Salwa Fitriyatunnisa</p>
          <p className="surface-positioning">Technology · ERP · Data</p>
          <div className="surface-actions">
            <a className="surface-begin" href="#about">
              Begin the dive <FaArrowDown size={13} aria-hidden="true" />
              <span className="surface-begin-line" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>



      <div className="hero-ribbon hero-ribbon-front" aria-hidden="true">
        <span className="hero-bubble hero-bubble-1" />
        <span className="hero-bubble hero-bubble-2" />
        <span className="hero-bubble hero-bubble-3" />
        <span className="hero-bubble hero-bubble-4" />
      </div>
    </section>
  );
}
