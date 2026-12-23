import React from 'react';

/**
 * Lightweight vector 3D-style retro exploration capsule.
 * Glossy ocean enamel, warm brass porthole, soft caustic sheen — no WebGL cost.
 */
export default function RetroSubmarine({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 680 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Retro underwater exploration submarine"
    >
      <defs>
        <linearGradient id="sub-hull" x1="160" y1="90" x2="430" y2="290" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#EAF7FD" />
          <stop offset="0.26" stopColor="#9DD9EF" />
          <stop offset="0.62" stopColor="#479BC2" />
          <stop offset="1" stopColor="#20577C" />
        </linearGradient>
        <linearGradient id="sub-cream" x1="200" y1="110" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFDF6" />
          <stop offset="0.55" stopColor="#F6EBD2" />
          <stop offset="1" stopColor="#D8BC8B" />
        </linearGradient>
        <linearGradient id="sub-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7E0AE" />
          <stop offset="0.45" stopColor="#D8A857" />
          <stop offset="1" stopColor="#8F6426" />
        </linearGradient>
        <radialGradient id="sub-glow" cx="0.42" cy="0.38" r="0.65">
          <stop offset="0" stopColor="#FFF8DC" />
          <stop offset="0.42" stopColor="#FFDC8E" />
          <stop offset="0.78" stopColor="#E8A64C" />
          <stop offset="1" stopColor="#9B5E21" />
        </radialGradient>
        <linearGradient id="sub-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sub-fin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#479BC2" />
          <stop offset="1" stopColor="#102B46" />
        </linearGradient>
        <radialGradient id="sub-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#050F1D" stopOpacity="0.34" />
          <stop offset="1" stopColor="#050F1D" stopOpacity="0" />
        </radialGradient>
        <filter id="sub-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Soft underwater shadow */}
      <ellipse cx="340" cy="322" rx="226" ry="28" fill="url(#sub-shadow)" />

      {/* Rear tail fins */}
      <path d="M126 184 C88 132 66 118 52 126 C72 158 84 182 88 202 Z" fill="url(#sub-fin)" />
      <path d="M126 214 C86 258 66 278 54 270 C74 242 86 220 92 202 Z" fill="url(#sub-fin)" />
      <path d="M126 184 C88 132 66 118 52 126 C72 158 84 182 88 202 Z" stroke="#DDF3FC" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Propeller */}
      <g className="sub-propeller">
        <circle cx="104" cy="202" r="11" fill="url(#sub-brass)" />
        <path d="M104 202 L104 166 C116 170 120 180 104 202 Z" fill="#E8C07D" />
        <path d="M104 202 L104 238 C92 234 88 224 104 202 Z" fill="#C99648" />
        <circle cx="104" cy="202" r="5" fill="#FFF6DE" />
      </g>

      {/* Conning tower + periscope */}
      <path d="M286 130 L294 88 C296 80 304 76 314 76 L372 76 C382 76 388 82 390 92 L396 130 Z" fill="url(#sub-hull)" stroke="#DDF3FC" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M292 104 L392 104 L394 116 L290 116 Z" fill="url(#sub-cream)" />
      <path d="M336 76 L336 48 C336 42 340 38 346 38 L358 38" stroke="url(#sub-brass)" strokeWidth="8" strokeLinecap="round" />
      <rect x="354" y="30" width="26" height="15" rx="7" fill="url(#sub-brass)" />
      <circle cx="376" cy="37" r="4" fill="#FFF2C9" />

      {/* Main capsule body */}
      <path
        d="M118 202 C118 148 196 118 320 118 C448 118 552 148 572 202 C552 256 448 286 320 286 C196 286 118 256 118 202 Z"
        fill="url(#sub-hull)"
        stroke="#EAF7FD"
        strokeOpacity="0.55"
        strokeWidth="2"
      />

      {/* Cream equator band */}
      <path
        d="M126 202 C158 226 232 240 320 240 C412 240 490 224 566 202 C552 256 448 286 320 286 C196 286 136 256 126 202 Z"
        fill="url(#sub-cream)"
        fillOpacity="0.92"
      />
      <path d="M124 202 C164 222 236 236 320 236 C408 236 488 222 568 202" stroke="#D8A857" strokeWidth="3" strokeOpacity="0.7" />

      {/* Glossy top highlight */}
      <path d="M168 162 C220 132 314 124 404 134 C346 132 248 140 194 166 Z" fill="#FFFFFF" fillOpacity="0.55" />
      <path d="M210 146 C268 130 340 128 390 134" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />

      {/* Warm beam glow around main porthole */}
      <circle cx="458" cy="196" r="68" fill="#FFE29A" fillOpacity="0.28" filter="url(#sub-soft)" />

      {/* Main brass porthole */}
      <circle cx="458" cy="196" r="54" fill="url(#sub-brass)" />
      <circle cx="458" cy="196" r="45" fill="#102B46" />
      <circle cx="458" cy="196" r="40" fill="url(#sub-glow)" />
      <path d="M428 174 C438 158 462 154 480 162 C462 164 444 174 436 190 Z" fill="url(#sub-glass)" />
      <circle cx="458" cy="196" r="45" stroke="#FFF3D2" strokeOpacity="0.45" strokeWidth="1.5" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={458 + Math.cos(rad) * 49}
            cy={196 + Math.sin(rad) * 49}
            r="2.6"
            fill="#FFF3D2"
            fillOpacity="0.85"
          />
        );
      })}

      {/* Small side portholes */}
      {[232, 296, 360].map((x) => (
        <g key={x}>
          <circle cx={x} cy="186" r="19" fill="url(#sub-brass)" />
          <circle cx={x} cy="186" r="13" fill="#20577C" />
          <circle cx={x} cy="186" r="10" fill="url(#sub-glow)" fillOpacity="0.85" />
          <path d={`M${x - 7} 181 C${x - 3} 176 ${x + 3} 176 ${x + 7} 179`} stroke="#FFF8E8" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}

      {/* Nose lamp + rivets */}
      <circle cx="548" cy="202" r="10" fill="url(#sub-brass)" />
      <circle cx="548" cy="202" r="5" fill="#FFF4CE" />
      {[150, 180, 210, 240, 270, 300, 330, 390, 420].map((x) => (
        <circle key={x} cx={x} cy="262" r="1.8" fill="#0A4A6B" fillOpacity="0.45" />
      ))}

      {/* Bottom keel */}
      <path d="M250 278 L420 278 L408 294 C372 300 298 300 262 294 Z" fill="url(#sub-fin)" />
      <path d="M256 292 C300 300 372 300 412 292" stroke="#9DD9EF" strokeOpacity="0.5" strokeWidth="2" />

      {/* Tiny trailing bubbles */}
      <circle cx="78" cy="154" r="6" fill="#FFFFFF" fillOpacity="0.55" stroke="#EAF7FD" />
      <circle cx="58" cy="130" r="4" fill="#FFFFFF" fillOpacity="0.45" />
      <circle cx="46" cy="106" r="2.5" fill="#FFFFFF" fillOpacity="0.4" />
    </svg>
  );
}
