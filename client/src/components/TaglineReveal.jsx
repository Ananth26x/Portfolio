import { useEffect, useMemo, useRef, useState } from 'react';

const TAGLINE_LINES = [
  'Software crafted with architectural clarity',
  'Full stack web platforms and cloud systems built for lasting speed and daily utility',
];

function checkReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function TaglineReveal() {
  const sectionRef = useRef(null);

  const { indexedLines, totalWords } = useMemo(() => {
    let counter = 0;
    const lines = TAGLINE_LINES.map((line) =>
      line.split(' ').map((word) => ({
        word,
        index: counter++,
      })),
    );
    return { indexedLines: lines, totalWords: counter };
  }, []);

  const [revealedCount, setRevealedCount] = useState(() =>
    checkReducedMotion() ? totalWords : 0,
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || checkReducedMotion()) return undefined;

    let timerId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;

        observer.disconnect();
        let current = 0;
        const step = () => {
          current += 1;
          setRevealedCount(current);
          if (current < totalWords) {
            timerId = window.setTimeout(step, 55);
          }
        };
        step();
      },
      { threshold: 0.12 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, [totalWords]);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering principles"
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] card-elevated p-6 sm:p-10 print:hidden"
    >
      <div className="space-y-4 max-w-[680px]">
        <div className="heading-3 font-display space-y-2 text-[var(--text-primary)]">
          {indexedLines.map((lineWords, lineIdx) => (
            <p key={`line-${lineIdx}`} className="leading-tight">
              {lineWords.map((item) => {
                const isActive = item.index < revealedCount;
                return (
                  <span
                    key={`word-${item.index}`}
                    data-active={isActive ? 'true' : 'false'}
                    className="tagline-word inline-block mr-2.5"
                  >
                    {item.word}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TaglineReveal;
