import { useEffect, useState } from 'react';
import { AxLogoMark, MoonIcon, SunIcon } from './Icons.jsx';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
];

export function Navbar({ theme, onToggleTheme, activeSection, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-translucent)] backdrop-blur-md transition-colors duration-300 ease-smooth print:hidden">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-6xl 2xl:max-w-7xl h-14 sm:h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-6"
      >
        {/* Left: Dot-matrix AX mark + portfolio */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[var(--text-primary)] hover:opacity-80 transition-opacity duration-300 ease-smooth min-h-[44px] shrink-0 whitespace-nowrap"
        >
          <AxLogoMark className="h-4 w-auto shrink-0" />
          <span className="font-display text-base font-semibold leading-none tracking-tight text-[var(--text-primary)]">
            portfolio
          </span>
        </a>

        {/* Center: Clean Section Links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 ease-smooth ${isActive
                  ? 'text-[var(--text-primary)] underline decoration-[var(--accent-terracotta)] decoration-2 underline-offset-[6px]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right: Resume + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center px-3.5 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] button-sm text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] active:scale-[0.98] cursor-pointer transition-all duration-300 ease-smooth whitespace-nowrap"
          >
            Resume
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] active:scale-[0.98] cursor-pointer transition-all duration-300 ease-smooth"
          >
            {theme === 'dark' ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden relative w-11 h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
          >
            <span
              className={`block w-4 h-0.5 bg-[var(--text-primary)] transition-transform duration-300 ease-smooth ${mobileOpen ? 'translate-y-1 rotate-45' : ''
                }`}
            />
            <span
              className={`block w-4 h-0.5 bg-[var(--text-primary)] transition-transform duration-300 ease-smooth ${mobileOpen ? '-translate-y-1 -rotate-45' : ''
                }`}
            />
          </button>
        </div>
      </nav>

      {/* Clean Mobile Menu Drawer */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!mobileOpen}
        className={`md:hidden fixed inset-x-0 top-14 sm:top-16 bottom-0 z-30 border-t border-[var(--border-hairline)] bg-[var(--bg-panel-mobile)] backdrop-blur-lg transition-opacity duration-300 ease-smooth ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="px-4 sm:px-6 py-6 h-full overflow-y-auto flex flex-col gap-3 max-w-md mx-auto">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            const delayMs = Math.min(idx * 60, 240);
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleLinkClick}
                style={{
                  transitionDelay: mobileOpen ? `${delayMs}ms` : '0ms',
                }}
                className={`block rounded-xl border px-4 py-3 min-h-[48px] title-2 transition-all duration-300 ease-smooth ${mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  } ${isActive
                    ? 'border-[var(--border-strong)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
              >
                {item.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="mt-2 w-full px-4 py-3 min-h-[48px] rounded-xl bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] button-sm cursor-pointer transition-colors duration-300 ease-smooth"
          >
            Resume
          </button>
        </div>
      </div>
    </header>
  );
}
