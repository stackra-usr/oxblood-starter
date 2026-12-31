import { useState } from "react";

/** A stack of elliptical sections twists along a wave. All rendering stays local. */
export function Ribbon() {
  const [shape, setShape] = useState(0);
  return <div className="art">
    <svg aria-hidden="true" viewBox="0 0 560 310" fill="none">
      <defs>
        <linearGradient id="ink" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#fb553c" />
          <stop offset=".46" stopColor="#c2133f" />
          <stop offset="1" stopColor="#510022" />
        </linearGradient>
      </defs>
      <g className="ribbon" key={shape} stroke="url(#ink)" strokeWidth="1.55">
        {Array.from({length: 102}, (_, i) => {
          const t = i / 101;
          const wave = Math.sin(2 * Math.PI * t + shape * 1.8);
          const angle = -40 + 215 * t + 30 * shape;
          return <ellipse key={i} transform={`translate(${106 + t * 348} ${155 + wave * 42}) rotate(${angle})`}
            rx={88 + 18 * Math.sin(Math.PI * t)} ry={42 + 18 * wave} />;
        })}
      </g>
    </svg>
    <button type="button" className="remix" onClick={() => setShape((shape+1)%3)} aria-label="Remix the ribbon">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h3c5 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 3-2 4-3.5M14 9c1-2 2-3 4-3h3m-4-4 4 4-4 4" /></svg>
      Remix
    </button>
  </div>;
}
