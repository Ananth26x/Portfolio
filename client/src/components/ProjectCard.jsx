import { sanitizeExternalUrl } from '../lib/url.js';
import { ArrowUpRightIcon, GitBranchIcon, GlobeIcon, TerminalWindowIcon } from './Icons.jsx';
import { ProjectSchematic } from './ProjectSchematic.jsx';

const MONTH_ABBR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CARD_ACCENTS = [
  { text: 'var(--accent-terracotta)', dot: 'var(--accent-terracotta)' },
  { text: 'var(--accent-cerulean)', dot: 'var(--accent-cerulean)' },
  { text: 'var(--accent-ochre)', dot: 'var(--accent-ochre-fill)' },
];

function formatProjectDate(isoDate) {
  if (!isoDate) return 'Recent';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recent';
  const month = MONTH_ABBR[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  return `${month} ${year}`;
}

export function ProjectCard({ project, index, onInspectReadme, onOutboundClick, featuredSpan = false }) {
  const num = String(index + 1).padStart(2, '0');
  const safeRepoUrl = sanitizeExternalUrl(project.repoUrl) || 'https://github.com/Ananth26x';
  const safeLiveUrl = sanitizeExternalUrl(project.liveUrl);
  const hasLiveUrl = Boolean(safeLiveUrl);
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

  return (
    <article
      className={`group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] card-elevated flex flex-col justify-between transition-[transform,border-color] duration-300 ease-smooth hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-[var(--border-hover)] ${featuredSpan ? 'md:col-span-2' : ''
        }`}
    >
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Card Header */}
        <div className="px-4 py-3 bg-[var(--bg-primary)] rounded-t-xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: accent.dot }}
              aria-hidden="true"
            />
            <span className="caption-3" style={{ color: accent.text }}>
              {num}
            </span>
            <span className="text-[var(--text-muted)]" aria-hidden="true">/</span>
            <span className="caption-4 text-[var(--text-secondary)]">GitHub Repository</span>
          </div>
          <span className="caption-4 text-[var(--text-muted)]">
            {formatProjectDate(project.updatedAt)}
          </span>
        </div>

        <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

        <div className={featuredSpan ? 'flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-0' : 'flex-1 min-w-0 flex flex-col'}>
          {/* Visual Preview */}
          <div className={featuredSpan ? 'lg:col-span-7 min-w-0 p-4' : 'p-4 pb-0 min-w-0'}>
            <ProjectSchematic project={project} index={index} />
          </div>

          {/* Copy & Stack */}
          <div className={`${featuredSpan ? 'lg:col-span-5 min-w-0 p-4 sm:p-5 flex flex-col justify-between' : 'flex-1 min-w-0 p-4 sm:p-5 flex flex-col justify-between'} gap-4`}>
            <div className="space-y-2">
              <h3 className="title-1 font-display text-[var(--text-primary)]">
                {project.title}
              </h3>
              <p className="body-6 text-[var(--text-secondary)]">
                {project.tagline}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {(project.stack || []).map((tech) => (
                  <span
                    key={tech}
                    className="caption-4 px-2.5 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.topics?.length ? (
                <div className="flex flex-wrap items-center gap-2">
                  {project.topics.map((topic) => (
                    <span key={topic} className="caption-5 text-[var(--text-muted)]">
                      #{topic}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />
        {/* Action Rail */}
        <div className="px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onInspectReadme(project)}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[44px] rounded-lg button-sm bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] active:scale-[0.98] cursor-pointer transition-all duration-300 ease-smooth"
          >
            <TerminalWindowIcon className="w-4 h-4" />
            <span>Read README</span>
          </button>

          <div className="flex items-center gap-2">
            <a
              href={safeRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onOutboundClick('repo', project)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg button-xsm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] active:scale-[0.98] transition-all duration-300 ease-smooth"
            >
              <GitBranchIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>

            {hasLiveUrl ? (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOutboundClick('live', project)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg button-xsm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] active:scale-[0.98] transition-all duration-300 ease-smooth"
              >
                <GlobeIcon className="w-3.5 h-3.5" />
                <span>Live</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Live deployment link unavailable"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg button-xsm border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-muted)] opacity-60 cursor-not-allowed"
              >
                <GlobeIcon className="w-3.5 h-3.5" />
                <span>Offline</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
