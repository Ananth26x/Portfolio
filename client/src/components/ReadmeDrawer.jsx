import { useEffect, useRef, useState } from 'react';
import { renderMarkdownBlocks } from '../lib/markdown.jsx';
import { sanitizeExternalUrl } from '../lib/url.js';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  RefreshIcon,
  TerminalWindowIcon,
  WarningIcon,
  XIcon,
} from './Icons.jsx';

const DEFAULT_ARCHITECTURE_FLOWS = {
  'insurance-management-platform': [
    'Client UI (React/Tailwind)',
    'JWT & RBAC Middleware',
    'REST API (Node/Express)',
    'MongoDB Persistence',
    'Render Deploy',
  ],
  cyrus: [
    'Source Code',
    'Lexer & Parser',
    'AST',
    'Scoped Symbol Table & Type Checker',
    'Python/Mojo Pipeline',
    'LLVM IR',
  ],
  'ax-os': [
    'User Intent',
    'Multi-Agent Router',
    'Persistent Second Brain Vault',
    'Tool Execution & Verification',
  ],
};

const PIPELINE_STEP_ACCENTS = [
  'var(--accent-terracotta)',
  'var(--accent-cerulean)',
  'var(--accent-ochre)',
];

function resolveGitHubRepo(project) {
  const fallback = { owner: 'Ananth26x', repo: project.slug };
  if (typeof project.repoUrl !== 'string' || !project.repoUrl.trim()) {
    return fallback;
  }
  try {
    const parsed = new URL(project.repoUrl.trim());
    if (!parsed.hostname.endsWith('github.com')) return fallback;
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (parts.length >= 2) {
      return {
        owner: parts[0],
        repo: parts[1].replace(/\.git$/i, ''),
      };
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function ReadmeDrawer({ project, onClose, onOutboundClick }) {
  const hasPreloadedReadme = typeof project.readme === 'string' && project.readme.trim().length > 0;
  const preloadedReadme = hasPreloadedReadme ? project.readme : '';
  const [activeView, setActiveView] = useState('readme'); // 'readme' | 'architecture'
  const [status, setStatus] = useState(() => (hasPreloadedReadme ? 'loaded' : 'loading')); // 'loading' | 'loaded' | 'fallback'
  const [markdown, setMarkdown] = useState(() => preloadedReadme);
  const [errorDetail, setErrorDetail] = useState('');
  const [copied, setCopied] = useState(false);
  const [retryToken, setRetryToken] = useState(0);
  const closeButtonRef = useRef(null);

  const { owner, repo } = resolveGitHubRepo(project);
  const safeRepoUrl = sanitizeExternalUrl(project.repoUrl) || `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const readmeApiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`;
  const architectureSteps =
    Array.isArray(project.architectureFlow) && project.architectureFlow.length > 0
      ? project.architectureFlow
      : DEFAULT_ARCHITECTURE_FLOWS[project.slug] || project.stack || [];

  useEffect(() => {
    if (hasPreloadedReadme && retryToken === 0) {
      return undefined;
    }

    const controller = new AbortController();

    fetch(readmeApiUrl, {
      signal: controller.signal,
      headers: {
        Accept: 'application/vnd.github.raw+json',
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} (${res.statusText || 'Not Found'})`);
        }
        const text = await res.text();
        if (!text.trim()) {
          throw new Error('GitHub README response was empty.');
        }
        setMarkdown(text);
        setErrorDetail('');
        setStatus('loaded');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (hasPreloadedReadme) {
          setMarkdown(preloadedReadme);
          setErrorDetail('');
          setStatus('loaded');
          return;
        }
        setErrorDetail(err.message || 'Network request failed');
        setStatus('fallback');
      });

    return () => controller.abort();
  }, [hasPreloadedReadme, preloadedReadme, readmeApiUrl, retryToken]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 80);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleRetry = () => {
    setStatus('loading');
    setErrorDetail('');
    setMarkdown('');
    setRetryToken((n) => n + 1);
  };

  const handleCopy = async () => {
    if (!markdown) return;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="readme-drawer-title"
    >
      <button
        type="button"
        aria-label="Close README drawer"
        onClick={onClose}
        className="animate-backdrop-in fixed inset-0 bg-[#121316]/60 backdrop-blur-xs cursor-pointer transition-opacity duration-300 ease-smooth"
      />

      <aside className="animate-drawer-in relative z-10 w-full sm:max-w-xl lg:max-w-2xl 2xl:max-w-3xl h-[100dvh] border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] flex flex-col shadow-xl">
        {/* Header Bar */}
        <div className="px-4 sm:px-6 py-3 bg-[var(--bg-primary)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <TerminalWindowIcon className="w-4 h-4 shrink-0 text-[var(--accent-terracotta)]" />
            <span id="readme-drawer-title" className="caption-3 truncate">
              {project.title} — README.md
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeView === 'readme' && status === 'loaded' ? (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg button-xsm border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] cursor-pointer transition-colors duration-300 ease-smooth"
              >
                {copied ? <CheckIcon className="w-3.5 h-3.5 text-[var(--accent-cerulean)]" /> : <CopyIcon className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            ) : null}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close README drawer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] cursor-pointer active:scale-[0.98] transition-all duration-300 ease-smooth"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

        {/* View Switcher & Repository Subheader */}
        <div className="px-4 sm:px-6 py-2.5 bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-2.5">
          <div
            role="tablist"
            aria-label="Project inspection view"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'readme'}
              onClick={() => setActiveView('readme')}
              className={`px-3 py-1.5 min-h-[36px] rounded-md caption-3 cursor-pointer transition-colors duration-200 ease-smooth ${
                activeView === 'readme'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Overview / README
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'architecture'}
              onClick={() => setActiveView('architecture')}
              className={`px-3 py-1.5 min-h-[36px] rounded-md caption-3 cursor-pointer transition-colors duration-200 ease-smooth ${
                activeView === 'architecture'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Architecture
            </button>
          </div>

          <p className="caption-5 font-mono-code text-[var(--text-secondary)] truncate min-w-0">
            {activeView === 'architecture'
              ? `${architectureSteps.length} pipeline stages`
              : `github.com/${owner}/${repo}`}
          </p>
        </div>

        <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

        {/* Content Viewport */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeView === 'architecture' ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 space-y-1.5">
                <p className="caption-5 uppercase text-[var(--text-muted)]">System Pipeline</p>
                <h3 className="title-2 font-display text-[var(--text-primary)]">{project.title}</h3>
                <p className="body-6 text-[var(--text-secondary)]">{project.tagline}</p>
              </div>

              <ol className="space-y-2" aria-label={`${project.title} architecture stages`}>
                {architectureSteps.map((stage, idx) => {
                  const accentColor = PIPELINE_STEP_ACCENTS[idx % PIPELINE_STEP_ACCENTS.length];
                  const isLast = idx === architectureSteps.length - 1;
                  return (
                    <li key={stage} className="space-y-2">
                      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 flex items-center justify-between gap-3 transition-[border-color] duration-200 ease-smooth hover:border-[var(--border-hover)]">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="caption-3 font-mono-code shrink-0"
                            style={{ color: accentColor }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="h-4 w-px bg-[var(--border-hairline)] shrink-0" aria-hidden="true" />
                          <span className="title-4 font-display text-[var(--text-primary)] truncate">
                            {stage}
                          </span>
                        </div>
                        <span className="caption-5 text-[var(--text-muted)] shrink-0">
                          {idx === 0 ? 'Input' : isLast ? 'Output' : 'Stage'}
                        </span>
                      </div>

                      {!isLast ? (
                        <div className="flex justify-center" aria-hidden="true">
                          <div className="flex flex-col items-center">
                            <span className="h-3 w-px bg-[var(--border-hairline)]" />
                            <svg viewBox="0 0 12 8" className="w-3 h-2 text-[var(--text-muted)]" fill="none">
                              <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ol>

              {project.stack?.length ? (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 space-y-2.5">
                  <p className="caption-5 uppercase text-[var(--text-muted)]">Stack Components</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="caption-4 px-2.5 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {activeView === 'readme' && status === 'loading' ? (
            <div className="space-y-4" aria-label="Loading README content">
              <div className="h-6 w-2/3 rounded-md skeleton-block" />
              <div className="h-4 w-full rounded-md skeleton-block" />
              <div className="h-4 w-5/6 rounded-md skeleton-block" />
              <div className="h-28 w-full rounded-lg border border-[var(--border-hairline)] p-3 space-y-2">
                <div className="h-3 w-1/2 rounded-sm skeleton-block" />
                <div className="h-3 w-3/4 rounded-sm skeleton-block" />
                <div className="h-3 w-2/3 rounded-sm skeleton-block" />
              </div>
              <div className="h-4 w-3/4 rounded-md skeleton-block" />
              <div className="h-4 w-4/5 rounded-md skeleton-block" />
            </div>
          ) : null}

          {activeView === 'readme' && status === 'loaded' ? (
            <div className="space-y-1">{renderMarkdownBlocks(markdown)}</div>
          ) : null}

          {activeView === 'readme' && status === 'fallback' ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 space-y-2">
                <div className="flex items-center gap-2 text-[var(--text-primary)]">
                  <WarningIcon className="w-4 h-4 shrink-0 text-[var(--accent-ochre)]" />
                  <span className="caption-3">README unavailable</span>
                </div>
                <p className="body-6 text-[var(--text-secondary)]">
                  Could not load live Markdown from GitHub ({errorDetail}). Showing verified project details below.
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
                <div className="space-y-1">
                  <p className="caption-5 uppercase text-[var(--text-muted)]">Project</p>
                  <h3 className="heading-5 font-display">{project.title}</h3>
                </div>

                <div className="space-y-1">
                  <p className="caption-5 uppercase text-[var(--text-muted)]">Overview</p>
                  <p className="body-6 text-[var(--text-secondary)]">{project.tagline}</p>
                </div>

                <div className="space-y-2">
                  <p className="caption-5 uppercase text-[var(--text-muted)]">Stack</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(project.stack || []).map((item) => (
                      <span
                        key={item}
                        className="caption-4 px-2.5 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-primary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg button-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] cursor-pointer transition-colors duration-300 ease-smooth"
                  >
                    <RefreshIcon className="w-3.5 h-3.5" />
                    <span>Retry</span>
                  </button>

                  <a
                    href={safeRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onOutboundClick('repo_fallback', project)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg button-sm bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] transition-colors duration-300 ease-smooth"
                  >
                    <span>Open repository</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

        {/* Footer Bar */}
        <div className="px-4 sm:px-6 py-3 bg-[var(--bg-primary)] flex flex-wrap items-center justify-between gap-2">
          <span className="caption-5 text-[var(--text-muted)]">
            Press Esc to close
          </span>
          <a
            href={safeRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOutboundClick('repo_drawer', project)}
            className="inline-flex items-center gap-1 min-h-[44px] px-2 caption-3 text-[var(--text-primary)] hover:text-[var(--accent-cerulean)] transition-colors duration-300 ease-smooth"
          >
            <span>View on GitHub</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </aside>
    </div>
  );
}

export default ReadmeDrawer;
