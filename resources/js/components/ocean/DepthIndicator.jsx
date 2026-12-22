import React from 'react';
import { useDepth } from '../../context/DepthContext';
import { useMode } from '../../context/ModeContext';

function formatMeters(meters) {
  return meters >= 1000 ? `${(meters / 1000).toFixed(1)}k m` : `${meters} m`;
}

/** Scroll-driven wayfinding: a full dive gauge in Ocean mode, a quiet line in Surface mode. */
export default function DepthIndicator() {
  const { progress, zone, meters, zones } = useDepth();
  const { isOcean } = useMode();
  const percent = Math.round(progress * 100);

  const bar = (
    <div className={`depth-progress ${isOcean ? 'depth-progress-mobile' : ''}`} role="progressbar" aria-label="Page progress" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );

  if (!isOcean) return bar;

  return (
    <>
      {bar}
      <div className="depth-indicator" aria-hidden="true">
      <div className="depth-rail">
        <span className="depth-fill" style={{ height: `${percent}%` }} />
        {zones.map((item) => (
          <span
            key={item.key}
            className={`depth-tick ${zone.key === item.key ? 'is-current' : ''}`}
            style={{ top: `${item.at * 100}%` }}
          />
        ))}
      </div>
        <div className="depth-readout">
          <span className="depth-zone">{zone.label}</span>
          <span className="depth-meters">{formatMeters(meters)} · {percent}%</span>
        </div>
      </div>
    </>
  );
}
