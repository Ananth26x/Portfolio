/* Minimalist geometric SVG icons & AX circuit/compiler logo mark */

export function AxLogoMark({ className = 'h-4 w-auto' }) {
  return (
    <svg
      viewBox="0 0 32.5 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Dot-matrix 'A' */}
      <circle cx="8" cy="2.5" r="1.2" fill="currentColor" />
      <circle cx="5.25" cy="5.75" r="1.2" fill="currentColor" />
      <circle cx="10.75" cy="5.75" r="1.2" fill="currentColor" />
      <circle cx="2.5" cy="9" r="1.2" fill="currentColor" />
      <circle cx="13.5" cy="9" r="1.2" fill="currentColor" />
      <circle cx="2.5" cy="12.25" r="1.2" fill="currentColor" />
      <circle cx="6.17" cy="12.25" r="1.2" fill="currentColor" />
      <circle cx="9.83" cy="12.25" r="1.2" fill="currentColor" />
      <circle cx="13.5" cy="12.25" r="1.2" fill="currentColor" />
      <circle cx="2.5" cy="15.5" r="1.2" fill="currentColor" />
      <circle cx="13.5" cy="15.5" r="1.2" fill="currentColor" />

      {/* Dot-matrix 'X' */}
      <circle cx="19" cy="2.5" r="1.2" fill="currentColor" />
      <circle cx="30" cy="2.5" r="1.2" fill="currentColor" />
      <circle cx="21.75" cy="5.75" r="1.2" fill="currentColor" />
      <circle cx="27.25" cy="5.75" r="1.2" fill="currentColor" />
      <circle cx="24.5" cy="9" r="1.2" fill="currentColor" />
      <circle cx="21.75" cy="12.25" r="1.2" fill="currentColor" />
      <circle cx="27.25" cy="12.25" r="1.2" fill="currentColor" />
      <circle cx="19" cy="15.5" r="1.2" fill="currentColor" />
      <circle cx="30" cy="15.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function SunIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="20" className={className} aria-hidden="true">
      <circle cx="128" cy="128" r="52" />
      <line x1="128" y1="24" x2="128" y2="48" strokeLinecap="square" />
      <line x1="128" y1="208" x2="128" y2="232" strokeLinecap="square" />
      <line x1="24" y1="128" x2="48" y2="128" strokeLinecap="square" />
      <line x1="208" y1="128" x2="232" y2="128" strokeLinecap="square" />
    </svg>
  );
}

export function MoonIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="20" className={className} aria-hidden="true">
      <path d="M208,152A84,84,0,0,1,104,48a84,84,0,1,0,104,104Z" strokeLinejoin="miter" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <line x1="64" y1="192" x2="192" y2="64" strokeLinecap="square" />
      <polyline points="88 64 192 64 192 168" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function TerminalWindowIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <rect x="32" y="48" width="192" height="160" strokeLinejoin="miter" />
      <polyline points="80 96 120 128 80 160" strokeLinecap="square" strokeLinejoin="miter" />
      <line x1="136" y1="160" x2="176" y2="160" strokeLinecap="square" />
    </svg>
  );
}

export function GitBranchIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <circle cx="80" cy="64" r="24" />
      <circle cx="80" cy="192" r="24" />
      <circle cx="176" cy="96" r="24" />
      <line x1="80" y1="88" x2="80" y2="168" />
      <path d="M176,120 C176,160 80,144 80,168" />
    </svg>
  );
}

export function GlobeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <circle cx="128" cy="128" r="96" />
      <ellipse cx="128" cy="128" rx="40" ry="96" />
      <line x1="36" y1="100" x2="220" y2="100" />
      <line x1="36" y1="156" x2="220" y2="156" />
    </svg>
  );
}

export function XIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="20" className={className} aria-hidden="true">
      <line x1="56" y1="56" x2="200" y2="200" strokeLinecap="square" />
      <line x1="200" y1="56" x2="56" y2="200" strokeLinecap="square" />
    </svg>
  );
}

export function CopyIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <rect x="88" y="88" width="128" height="128" />
      <polyline points="168 88 168 40 40 40 40 168 88 168" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="20" className={className} aria-hidden="true">
      <polyline points="44 136 96 188 212 72" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function RefreshIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <polyline points="176 96 224 96 224 48" strokeLinecap="square" />
      <path d="M216,128a88,88,0,1,1-25.8-62.2L224,96" strokeLinecap="square" />
    </svg>
  );
}

export function WarningIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <polygon points="128 32 232 216 24 216" strokeLinejoin="miter" />
      <line x1="128" y1="100" x2="128" y2="148" strokeLinecap="square" />
      <circle cx="128" cy="182" r="6" fill="currentColor" />
    </svg>
  );
}

export function SearchIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" className={className} aria-hidden="true">
      <circle cx="112" cy="112" r="72" />
      <line x1="164" y1="164" x2="216" y2="216" strokeLinecap="square" />
    </svg>
  );
}
