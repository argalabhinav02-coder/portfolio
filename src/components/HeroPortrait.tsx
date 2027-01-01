import { useState } from 'react';
import { PROFILE } from '../data/profile';

export function HeroPortrait() {
  const [pulseCount, setPulseCount] = useState(0);
  const [tilted, setTilted] = useState(false);

  const handleClick = () => {
    setTilted((prev) => !prev);
    setPulseCount((c) => c + 1);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`hero-portrait-btn ${tilted ? 'is-tilted' : ''}`}
      aria-label={`Portrait of ${PROFILE.name} — click to animate`}
    >
      {/* Conic accent outer ring matching reference */}
      <span className="hero-portrait-ring" aria-hidden="true" />
      <span className="hero-portrait-inner">
        <img
          src={PROFILE.portrait}
          alt={`${PROFILE.name}, Chief Executive Officer of Viva Technologies`}
          className="hero-portrait-img"
          width={300}
          height={300}
          decoding="async"
          fetchPriority="high"
        />
      </span>

      {/* Refined ambient orbital sparks & twinkles echoing reference keyframes */}
      <span className="portrait-ornament portrait-ornament--spark1" aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none">
          <path d="M10 1L11.8 8.2L19 10L11.8 11.8L10 19L8.2 11.8L1 10L8.2 8.2L10 1Z" fill="var(--accent)" />
        </svg>
      </span>
      <span className="portrait-ornament portrait-ornament--spark2" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z" fill="var(--accent)" />
        </svg>
      </span>
      <span className="portrait-ornament portrait-ornament--dot1" aria-hidden="true" />
      <span className="portrait-ornament portrait-ornament--dot2" aria-hidden="true" />

      {/* Click spring burst ring */}
      {pulseCount > 0 && <span key={pulseCount} className="portrait-pulse-ring" aria-hidden="true" />}
    </button>
  );
}
