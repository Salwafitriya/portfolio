import React, { useEffect, useState } from 'react';

const COUNT = 16;

/** Deterministic positions avoid layout jumps and keep the DOM cheap. */
const particles = Array.from({ length: COUNT }, (_, i) => {
  const seed = (i * 37) % 101;
  return {
    left: `${(seed * 0.93).toFixed(1)}%`,
    size: `${(3 + ((i * 7) % 9)).toFixed(0)}px`,
    duration: `${16 + ((i * 5) % 15)}s`,
    delay: `-${((i * 9) % 28)}s`,
    drift: `${((i % 2 ? 1 : -1) * (30 + (i * 11) % 70)).toFixed(0)}px`,
    bubble: i % 3 === 0,
  };
});

export default function ParticleField() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (!visible) return null;

  return (
    <div className="ocean-particles">
      {particles.map((p, i) => (
        <span
          key={i}
          className={p.bubble ? 'ocean-bubble' : 'ocean-mote'}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
            '--drift': p.drift,
          }}
        />
      ))}
    </div>
  );
}
