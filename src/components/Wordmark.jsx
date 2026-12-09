import React from 'react';

// Compact header arch-and-thread emblem.
export function ArchThreadEmblem({ size = 24 }) {
  return (
    <svg
      viewBox="0 0 28 28"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="arch-thread-emblem"
      aria-hidden="true"
    >
      <path d="M5 24 V13 C5 7.5 9.2 4 14 4 C18.8 4 23 7.5 23 13 V24" />
      <path d="M3 16 Q14 11 25 16" stroke="#963B42" />
      <line x1="14" y1="4" x2="14" y2="24" strokeOpacity="0.45" />
    </svg>
  );
}

// Fine Indian-arch framing, terracotta thread beneath letters, and tiny handwork marks.
function HeroWordmarkEmblem() {
  return (
    <>
      <svg
        className="hero-wordmark-ornament"
        viewBox="0 0 900 260"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {/* Fine cusped Indian arch outline framing the wordmark without crossing letters */}
        <path
          className="hero-arch-path"
          d="M18 242 V128 C18 76, 86 48, 224 44 C338 41, 412 31, 450 14 C488 31, 562 41, 676 44 C814 48, 882 76, 882 128 V242"
          stroke="#24221F"
          strokeOpacity="0.32"
          strokeWidth="1.35"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Quiet muted-gold baseline sill beneath the arch */}
        <line
          className="hero-arch-sill"
          x1="18"
          y1="242"
          x2="882"
          y2="242"
          stroke="#B98729"
          strokeOpacity="0.42"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
        />

        {/* Delicate terracotta thread line weaving gently beneath the letters */}
        <path
          className="hero-thread-path"
          d="M52 229 C190 221, 315 237, 450 229 C585 221, 710 237, 848 229"
          stroke="#963B42"
          strokeWidth="1.8"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Non-stretching tiny handwork marks aligned to the arch crown and shoulders */}
      <span className="hero-ornament-marks" aria-hidden="true">
        <svg className="hero-crown-mark" viewBox="0 0 14 14" width="12" height="12" fill="none">
          <path d="M7 1 L13 7 L7 13 L1 7 Z" stroke="#B98729" strokeWidth="1.2" />
          <circle cx="7" cy="7" r="2" fill="#963B42" />
        </svg>
        <span className="hero-inlay-dot is-left" />
        <span className="hero-inlay-dot is-right" />
      </span>
    </>
  );
}

export function Wordmark({ variant = 'header', showEmblem = false, className = '' }) {
  const isHero = variant === 'hero';

  if (isHero) {
    return (
      <span className={`hero-emblem-frame ${className}`.trim()}>
        <HeroWordmarkEmblem />
        <span className="viraasat-wordmark is-hero">VIRAASAT</span>
      </span>
    );
  }

  return (
    <span className={`wordmark-lockup is-header ${className}`.trim()}>
      {showEmblem && <ArchThreadEmblem size={24} />}
      <span className="viraasat-wordmark is-header">VIRAASAT</span>
    </span>
  );
}
