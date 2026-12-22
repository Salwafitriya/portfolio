import React from 'react';

const RAYS = [
  { left: '8%', width: '11%', delay: '0s', duration: '19s' },
  { left: '26%', width: '7%', delay: '-6s', duration: '24s' },
  { left: '52%', width: '13%', delay: '-11s', duration: '21s' },
  { left: '74%', width: '8%', delay: '-3s', duration: '27s' },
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
