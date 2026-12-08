export function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[min(100vw,1680px)] overflow-hidden print:hidden"
    >
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block text-[var(--text-primary)]"
      >
        <defs>
          <radialGradient id="hero-paper-vignette" cx="28%" cy="46%" r="58%">
            <stop offset="0%" stopColor="var(--hero-vignette-color)" stopOpacity="0.96" />
            <stop offset="56%" stopColor="var(--hero-vignette-color)" stopOpacity="0.82" />
            <stop offset="100%" stopColor="var(--hero-vignette-color)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Bold diagonal Bauhaus ribbons (~45 deg) sweeping behind portrait toward bottom-center */}
        <g style={{ opacity: 'var(--hero-ribbon-opacity)' }}>
          <polygon
            points="1165,-40 1255,-40 495,720 405,720"
            fill="var(--hero-ribbon-ochre)"
          />
          <polygon
            points="1264,-40 1354,-40 594,720 504,720"
            fill="var(--hero-ribbon-cerulean)"
          />
          <polygon
            points="1363,-40 1448,-40 688,720 603,720"
            fill="var(--hero-ribbon-terracotta)"
          />
        </g>

        {/* Split-color concentric drafting circle (upper-left of portrait) */}
        <g transform="translate(822 178)">
          <g style={{ opacity: 'var(--hero-ribbon-opacity)' }}>
            {/* Top-left terracotta semicircle */}
            <path d="M -72 0 A 72 72 0 0 1 72 0 Z" fill="var(--hero-ribbon-terracotta)" />
            {/* Bottom-left ochre quadrant */}
            <path d="M -72 0 A 72 72 0 0 0 0 72 L 0 0 Z" fill="var(--hero-ribbon-ochre)" />
            {/* Bottom-right cerulean quadrant */}
            <path d="M 0 0 L 72 0 A 72 72 0 0 1 0 72 Z" fill="var(--hero-ribbon-cerulean)" />
          </g>
          <circle cx="0" cy="0" r="94" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1" />
          <circle cx="0" cy="0" r="116" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M -128 0 H 128 M 0 -128 V 128" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
          <line
            x1="-92"
            y1="-92"
            x2="138"
            y2="138"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        </g>

        {/* Split-color concentric drafting circle (mid-right edge of portrait) */}
        <g transform="translate(1316 392)">
          <g style={{ opacity: 'var(--hero-ribbon-opacity)' }}>
            <path d="M 0 -66 A 66 66 0 0 0 0 66 Z" fill="var(--hero-ribbon-ochre)" />
            <path d="M 0 -66 A 66 66 0 0 1 66 0 L 0 0 Z" fill="var(--hero-ribbon-cerulean)" />
            <path d="M 0 0 L 66 0 A 66 66 0 0 1 0 66 Z" fill="var(--hero-ribbon-terracotta)" fillOpacity="0.72" />
          </g>
          <circle cx="0" cy="0" r="88" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
          <circle cx="0" cy="0" r="108" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M -118 0 H 118 M 0 -118 V 118" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        </g>

        {/* Subtle golden-ratio spiral & construction grid (upper-right corner of portrait zone) */}
        <g
          transform="translate(1156 36)"
          stroke="var(--hero-gold-stroke)"
          strokeOpacity="0.45"
          strokeWidth="1"
        >
          <rect x="0" y="0" width="210" height="130" />
          <line x1="130" y1="0" x2="130" y2="130" />
          <line x1="130" y1="80" x2="210" y2="80" />
          <line x1="160" y1="80" x2="160" y2="130" />
          <line x1="130" y1="100" x2="160" y2="100" />
          <line x1="150" y1="80" x2="150" y2="100" />
          {/* Continuous Fibonacci arc */}
          <path
            d="M 0 130 A 130 130 0 0 1 130 0 A 80 80 0 0 1 210 80 A 50 50 0 0 1 160 130 A 30 30 0 0 1 130 100 A 20 20 0 0 1 150 80"
            strokeOpacity="0.55"
            strokeWidth="1.25"
          />
        </g>

        {/* Lower-right organic topographic contours */}
        <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
          <path d="M 1030 720 C 1074 636, 1182 590, 1296 566 C 1358 552, 1404 522, 1440 486" />
          <path d="M 1086 720 C 1126 654, 1216 614, 1316 594 C 1368 584, 1408 558, 1440 526" />
          <path d="M 1146 720 C 1182 670, 1252 638, 1338 622 C 1380 614, 1414 592, 1440 566" />
          <path d="M 1212 720 C 1244 686, 1298 662, 1362 650 C 1396 644, 1422 626, 1440 606" />
          <path d="M 1284 720 C 1312 698, 1350 684, 1392 678 C 1414 674, 1428 662, 1440 648" />
        </g>

        {/* Lower-left subtle drafting protractor & vector arc cluster */}
        <g transform="translate(210 618)" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1">
          <path d="M -138 0 A 138 138 0 0 1 138 0" />
          <path d="M -104 0 A 104 104 0 0 1 104 0" strokeDasharray="3 4" />
          <path d="M -68 0 A 68 68 0 0 1 68 0" />
          <line x1="-150" y1="0" x2="150" y2="0" />
          <line x1="0" y1="-150" x2="0" y2="34" />
          <line x1="-119" y1="-69" x2="0" y2="0" />
          <line x1="-69" y1="-119" x2="0" y2="0" />
          <line x1="69" y1="-119" x2="0" y2="0" />
          <line x1="119" y1="-69" x2="0" y2="0" />
          {/* Protractor arrowhead */}
          <path d="M 132 -12 L 138 0 L 128 -2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="0" cy="0" r="3" fill="var(--hero-ribbon-terracotta)" fillOpacity="0.45" stroke="none" />
        </g>

        {/* Soft radial paper-tone vignette ensuring crisp text legibility on the left */}
        <rect x="0" y="0" width="1120" height="720" fill="url(#hero-paper-vignette)" />
      </svg>
    </div>
  );
}
