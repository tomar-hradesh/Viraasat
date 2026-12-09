import React from 'react';

// Minimal technique-inspired SVG line motifs — purely decorative linear marks, never fake artifacts.
export function CraftMotif({ craftId, className = '' }) {
  return (
    <svg
      viewBox="0 0 80 24"
      width="80"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`craft-motif ${className}`.trim()}
      aria-hidden="true"
    >
      {craftId === 'patan-patola' && (
        <>
          <line x1="2" y1="8" x2="78" y2="8" />
          <line x1="2" y1="16" x2="78" y2="16" />
          <line x1="18" y1="2" x2="18" y2="22" />
          <line x1="40" y1="2" x2="40" y2="22" />
          <line x1="62" y1="2" x2="62" y2="22" />
        </>
      )}
      {craftId === 'toda-embroidery' && (
        <polyline points="2,18 12,6 22,18 32,6 42,18 52,6 62,18 72,6 78,13" />
      )}
      {craftId === 'chamba-rumal' && (
        <>
          <path d="M2 10 C18 2, 30 2, 40 10 C50 18, 62 18, 78 10" />
          <path d="M2 14 C18 22, 30 22, 40 14 C50 6, 62 6, 78 14" />
        </>
      )}
      {craftId === 'rogan-art' && (
        <path d="M2 18 C16 18, 18 5, 34 5 C46 5, 44 19, 58 19 C69 19, 71 7, 78 7" />
      )}
      {craftId === 'bastar-dhokra' && (
        <path d="M4 12 C4 6, 16 6, 16 12 C16 18, 28 18, 28 12 C28 6, 40 6, 40 12 C40 18, 52 18, 52 12 C52 6, 64 6, 64 12 C64 18, 76 18, 76 12" />
      )}
      {craftId === 'kashmir-pashmina' && (
        <>
          <path d="M2 15 Q20 6 40 15 T78 15" />
          <path d="M2 19 Q20 11 40 19 T78 19" strokeOpacity="0.55" />
        </>
      )}
      {craftId === 'bidriware' && (
        <>
          <polyline points="2,12 16,12 22,5 34,5 40,12 58,12 64,19 78,19" />
          <circle cx="49" cy="12" r="2.2" />
        </>
      )}
      {craftId === 'jaipur-blue-pottery' && (
        <>
          <circle cx="14" cy="12" r="8" />
          <circle cx="14" cy="12" r="3.5" />
          <path d="M28 12 H78" />
          <path d="M44 12 C50 6, 56 6, 62 12 C56 18, 50 18, 44 12 Z" />
        </>
      )}
    </svg>
  );
}

// Single continuous fine thread stroke echoing each craft's motif, drawn once on detail page entry.
export function CraftThreadStroke({ craftId, className = '' }) {
  const paths = {
    'patan-patola': 'M2 10 H44 V3 V17 V10 H118',
    'toda-embroidery': 'M2 14 L12 5 L22 14 L32 5 L42 14 L52 5 L62 14 H118',
    'chamba-rumal': 'M2 10 C22 2, 38 18, 58 10 C78 2, 96 18, 118 10',
    'rogan-art': 'M2 15 C20 15, 22 4, 42 4 C58 4, 54 16, 72 16 C88 16, 94 7, 118 7',
    'bastar-dhokra': 'M2 10 C8 4, 18 4, 24 10 C30 16, 40 16, 46 10 C52 4, 62 4, 68 10 H118',
    'kashmir-pashmina': 'M2 12 Q28 4 56 12 T118 11',
    bidriware: 'M2 11 H26 L34 4 H52 L60 11 H86 L94 17 H118',
    'jaipur-blue-pottery': 'M2 11 H34 C42 4, 52 4, 60 11 C52 18, 42 18, 34 11 M60 11 H118'
  };

  const d = paths[craftId] || 'M2 10 H118';

  return (
    <svg
      viewBox="0 0 120 20"
      width="120"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`detail-thread-stroke ${className}`.trim()}
      aria-hidden="true"
    >
      <path className="detail-thread-path" d={d} />
    </svg>
  );
}
