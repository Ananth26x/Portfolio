import { useState } from 'react';

const LOCAL_PORTRAIT = '/profile.jpg';
const GITHUB_PORTRAIT = 'https://github.com/ananth26x.png?size=1024';

export function PortraitCard() {
  const [stage, setStage] = useState('local'); // 'local' | 'github' | 'fallback'

  const handleImageError = () => {
    setStage((current) => {
      if (current === 'local') return 'github';
      return 'fallback';
    });
  };

  return (
    <div className="group relative">
      {/* Minimal corner drafting crosshairs framing the elevated portrait */}
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -inset-2.5 sm:-inset-3.5 w-[calc(100%+1.25rem)] sm:w-[calc(100%+1.75rem)] h-[calc(100%+1.25rem)] sm:h-[calc(100%+1.75rem)] text-[var(--text-primary)] opacity-75 group-hover:opacity-100 transition-opacity duration-500 ease-smooth motion-reduce:transition-none"
      >
        <rect
          x="10"
          y="10"
          width="400"
          height="500"
          rx="18"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <g stroke="currentColor" strokeOpacity="0.28" strokeWidth="1">
          <path d="M 2 10 H 18 M 10 2 V 18" />
          <path d="M 402 10 H 418 M 410 2 V 18" />
          <path d="M 2 510 H 18 M 10 502 V 518" />
          <path d="M 402 510 H 418 M 410 502 V 518" />
        </g>
        <circle cx="410" cy="10" r="2.25" fill="var(--accent-terracotta)" fillOpacity="0.78" />
        <circle cx="10" cy="510" r="2.25" fill="var(--accent-ochre-fill)" fillOpacity="0.78" />
        <circle cx="410" cy="510" r="2.25" fill="var(--accent-cerulean)" fillOpacity="0.78" />
      </svg>

      <figure
        style={{ boxShadow: 'var(--shadow-portrait)' }}
        className="relative z-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 sm:p-3 space-y-3 transition-[border-color] duration-300 ease-smooth hover:border-[var(--border-hover)]"
      >
        <div className="w-full aspect-[4/5] rounded-lg overflow-hidden bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
          {stage === 'fallback' ? (
            <svg
              viewBox="0 0 400 500"
              className="w-full h-full block text-[var(--text-primary)]"
              role="img"
              aria-label="Ananthakrishnan portrait monogram"
            >
              <rect width="400" height="500" fill="currentColor" fillOpacity="0.06" />
              <circle cx="200" cy="195" r="76" fill="currentColor" fillOpacity="0.1" />
              <path d="M96 420 C96 332 142 292 200 292 C258 292 304 332 304 420" fill="currentColor" fillOpacity="0.1" />
              <text
                x="200"
                y="212"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                fontSize="44"
                fontWeight="600"
              >
                AX
              </text>
            </svg>
          ) : (
            <img
              src={stage === 'local' ? LOCAL_PORTRAIT : GITHUB_PORTRAIT}
              alt="Portrait of Ananthakrishnan, Full Stack Software Engineer"
              fetchPriority="high"
              decoding="sync"
              onError={handleImageError}
              className="w-full h-full object-cover object-top block"
            />
          )}
        </div>

        <figcaption className="px-1 pb-0.5 flex items-center justify-between gap-2 caption-4 text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-2 text-[var(--text-primary)]">
            <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--accent-ochre-fill)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--accent-cerulean)]" />
            </span>
            <span>Ananthakrishnan</span>
          </span>
          <span className="text-[var(--text-muted)]">Kottayam, India</span>
        </figcaption>
      </figure>
    </div>
  );
}
