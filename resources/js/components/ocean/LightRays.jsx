import React from 'react';

const RAYS = [
  { left: '14%', width: '11%', delay: '0s', duration: '24s' },
  { left: '68%', width: '9%', delay: '-11s', duration: '29s' },
];

/** Slow, skewed shafts of light that fade out as the visitor descends. */
export default function LightRays() {
  return (
    <div className="ocean-rays">
      {RAYS.map((ray) => (
        <span
          key={ray.left}
          className="ocean-ray"
          style={{
            left: ray.left,
            width: ray.width,
            animationDelay: ray.delay,
            animationDuration: ray.duration,
          }}
        />
      ))}
    </div>
  );
}
