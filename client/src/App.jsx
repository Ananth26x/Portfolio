import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, RefreshIcon, SearchIcon, XIcon } from './components/Icons.jsx';
import { HeroArtwork } from './components/HeroArtwork.jsx';
import { Navbar } from './components/Navbar.jsx';
import { PortraitCard } from './components/PortraitCard.jsx';
import { ProjectCard } from './components/ProjectCard.jsx';
import { FALLBACK_PROJECTS } from './data/fallbackProjects.js';
import { initPostHog, trackEvent } from './lib/posthog.js';

const ReadmeDrawer = lazy(() => import('./components/ReadmeDrawer.jsx'));
const ResumeModal = lazy(() => import('./components/ResumeModal.jsx'));
const TaglineReveal = lazy(() => import('./components/TaglineReveal.jsx'));

const GITHUB_PROFILE_URL = 'https://github.com/Ananth26x';
const LINKEDIN_PROFILE_URL = 'https://linkedin.com/in/ananth26x';
const EMAIL_ADDRESS = 'axananthan@outlook.com';
const THEME_STORAGE_KEY = 'ax-portfolio-theme';
const PROJECTS_PER_PAGE = 6;
const MAX_STACK_FILTERS = 7;
const DEFAULT_LIVE_API_URL = 'https://ax-portfolio-api.onrender.com';

function getApiBaseUrl() {
  const configured =
    typeof import.meta.env?.VITE_API_URL === 'string' ? import.meta.env.VITE_API_URL.trim() : '';
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (
    import.meta.env?.PROD &&
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
  ) {
    return DEFAULT_LIVE_API_URL;
  }
  return '';
}

const SKILL_GROUPS = [
  {
    title: 'Languages',
    accentText: 'var(--accent-terracotta)',
    accentDot: 'var(--accent-terracotta)',
    items: ['JavaScript', 'Python', 'Java', 'C++', 'PHP', 'SQL', 'Mojo', 'Bash'],
  },
  {
    title: 'Full Stack',
    accentText: 'var(--accent-cerulean)',
    accentDot: 'var(--accent-cerulean)',
    items: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'MongoDB', 'MySQL'],
  },
  {
    title: 'Cloud & DevOps',
    accentText: 'var(--accent-ochre)',
    accentDot: 'var(--accent-ochre-fill)',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'AWS (EC2, S3, RDS)', 'Oracle Cloud', 'Render', 'Netlify'],
  },
  {
    title: 'Infrastructure & Tooling',
    accentText: 'var(--text-primary)',
    accentDot: 'var(--text-primary)',
    items: [
      'Proxmox VE',
      'VMware ESXi',
      'TrueNAS',
      'Nginx',
      'Traefik',
      'WireGuard',
      'Prometheus',
      'Grafana',
      'Zabbix',
      'Uptime Kuma',
      'LLVM',
      'Playwright',
    ],
  },
];

function checkReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function RevealSection({ id, ariaLabel, className = '', children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => checkReducedMotion());

  useEffect(() => {
    const node = ref.current;
    if (!node || checkReducedMotion()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.02 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      aria-label={ariaLabel}
      data-visible={visible ? 'true' : 'false'}
      className={`reveal-section scroll-mt-24 ${className}`}
    >
      {children}
    </section>
  );
}

export function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  });

  const [activeSection, setActiveSection] = useState('projects');
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [usingFallbackCatalog, setUsingFallbackCatalog] = useState(false);
  const [projectsRetryCount, setProjectsRetryCount] = useState(0);

  const [activeFilter, setActiveFilter] = useState({ type: 'all', value: 'ALL' });
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const copyTimerRef = useRef(null);
  const contactTrapRef = useRef(null);

  // Update ultra-thin reading progress bar via GPU-composited scaleX
  useEffect(() => {
    if (checkReducedMotion()) return undefined;

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const next = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(next);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Sync theme attribute and theme-color meta tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#111413' : '#F4F4EF');
    }
  }, [theme]);

  // Lazy-load PostHog after browser idle if VITE_POSTHOG_KEY is set
  useEffect(() => {
    initPostHog();
  }, []);

  // Track active section in navbar via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['projects', 'skills', 'experience', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Fetch /api/projects catalog with clean fallback
  useEffect(() => {
    const controller = new AbortController();
    const apiBase = getApiBaseUrl();
    const projectsUrl = apiBase ? `${apiBase}/api/projects` : '/api/projects';

    fetch(projectsUrl, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
          setUsingFallbackCatalog(false);
        } else {
          setProjects(FALLBACK_PROJECTS);
          setUsingFallbackCatalog(true);
        }
        setProjectsLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setProjects(FALLBACK_PROJECTS);
        setUsingFallbackCatalog(true);
        setProjectsLoading(false);
      });

    return () => controller.abort();
  }, [projectsRetryCount]);

  // Derive topic & stack filters with live item counts
  const filterOptions = useMemo(() => {
    const topicCounts = new Map();
    const stackCounts = new Map();

    for (const project of projects) {
      for (const topic of project.topics || []) {
        topicCounts.set(topic, (topicCounts.get(topic) || 0) + 1);
      }
      for (const tech of project.stack || []) {
        stackCounts.set(tech, (stackCounts.get(tech) || 0) + 1);
      }
    }

    return {
      topics: Array.from(topicCounts.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([value, count]) => ({ value, count })),
      stacks: Array.from(stackCounts.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, MAX_STACK_FILTERS)
        .map(([value, count]) => ({ value, count })),
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let matches = projects;

    if (activeFilter.type === 'topic') {
      matches = matches.filter((p) => (p.topics || []).includes(activeFilter.value));
    } else if (activeFilter.type === 'stack') {
      matches = matches.filter((p) => (p.stack || []).includes(activeFilter.value));
    }

    const query = searchQuery.trim().toLowerCase();
    if (query) {
      matches = matches.filter((p) => {
        const haystack = [
          p.title || '',
          p.tagline || '',
          ...(p.stack || []),
          ...(p.topics || []),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      });
    }

    return matches;
  }, [projects, activeFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleProjects = useMemo(() => {
    if (showAllProjects) return filteredProjects;
    const start = (safePage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [filteredProjects, safePage, showAllProjects]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleRetryProjects = () => {
    setProjectsLoading(true);
    setProjectsRetryCount((n) => n + 1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
    setShowAllProjects(false);
  };

  const handleResetAllFilters = () => {
    setActiveFilter({ type: 'all', value: 'ALL' });
    setSearchQuery('');
    setCurrentPage(1);
    setShowAllProjects(false);
  };

  const handleSelectFilter = (type, value) => {
    setActiveFilter({ type, value });
    setCurrentPage(1);
    setShowAllProjects(false);
    const count =
      type === 'all'
        ? projects.length
        : projects.filter((p) =>
          type === 'topic' ? (p.topics || []).includes(value) : (p.stack || []).includes(value),
        ).length;

    trackEvent('topic_filter_select', {
      filter_type: type,
      filter_value: value,
      result_count: count,
    });
  };

  const handleFilterTabKeyDown = (event, currentIndex, tabItems) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabItems.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabItems.length) % tabItems.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabItems.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    const target = tabItems[nextIndex];
    handleSelectFilter(target.type, target.value);
    const parent = event.currentTarget.parentElement;
    const buttons = parent?.querySelectorAll('[role="tab"]');
    buttons?.[nextIndex]?.focus();
  };

  const handleInspectReadme = (project) => {
    trackEvent('project_card_click', {
      project_id: project.id,
      project_slug: project.slug,
      project_title: project.title,
    });
    trackEvent('readme_drawer_open', {
      project_slug: project.slug,
      source: 'catalog_card',
    });
    setSelectedProject(project);
  };

  const handleOpenResume = () => {
    trackEvent('outbound_link_click', { target: 'resume_pdf' });
    setResumeOpen(true);
  };

  const handleCopyEmail = async (source) => {
    if (contactTrapRef.current && contactTrapRef.current.value.trim() !== '') {
      return;
    }
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setEmailCopied(true);
      trackEvent('outbound_link_click', { target: source, action: 'copy_email' });
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setEmailCopied(false);
      }, 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleOutboundClick = (target, project = null) => {
    trackEvent('outbound_link_click', {
      target,
      project_slug: project?.slug || null,
      url:
        target.startsWith('github')
          ? GITHUB_PROFILE_URL
          : target.startsWith('linkedin')
            ? LINKEDIN_PROFILE_URL
            : target.startsWith('email')
              ? `mailto:${EMAIL_ADDRESS}`
              : target === 'live'
                ? project?.liveUrl
                : project?.repoUrl,
    });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col overflow-x-clip">
      {/* Ultra-thin scroll progress bar */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 inset-x-0 z-50 h-[2px] origin-left pointer-events-none print:hidden"
        style={{
          backgroundImage:
            'linear-gradient(90deg, var(--accent-terracotta) 0%, var(--accent-ochre-fill) 55%, var(--accent-cerulean) 100%)',
          transform: `scaleX(${scrollProgress})`,
        }}
      />

      {/* Skip to content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 px-3 py-2 rounded-lg button-sm bg-[var(--text-primary)] text-[var(--bg-primary)] print:hidden"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        onOpenResume={handleOpenResume}
        onOutboundClick={handleOutboundClick}
      />

      <main
        id="main-content"
        className={`flex-1 mx-auto w-full max-w-6xl 2xl:max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14 xl:py-16 space-y-10 sm:space-y-14 lg:space-y-16 ${resumeOpen ? 'print:hidden' : ''
          }`}
      >
        {/* HERO SECTION */}
        <section aria-label="Introduction and portrait" className="relative space-y-8 py-2 sm:py-4">
          <HeroArtwork />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Identity, Bio & Actions */}
            <div className="lg:col-span-7 min-w-0 space-y-6 animate-hero-enter">
              <div className="space-y-4 max-w-[680px]">
                <h1 className="heading-1 font-display hero-text-gradient leading-tight">
                  Ananthakrishnan
                </h1>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
                    <span className="w-3 h-1 rounded-full bg-[var(--accent-terracotta)]" />
                    <span className="w-3 h-1 rounded-full bg-[var(--accent-ochre-fill)]" />
                    <span className="w-3 h-1 rounded-full bg-[var(--accent-cerulean)]" />
                  </span>
                  <p className="title-1 text-[var(--text-primary)]">
                    Full Stack Software Engineer
                  </p>
                </div>

                <p className="body-3 text-[var(--text-secondary)] max-w-[680px]">
                  Based in Kerala, India. Building MERN web applications, RESTful APIs, and automated cloud infrastructure with clean architecture and daily utility.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-lg button-sm bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] active:scale-[0.98] transition-all duration-300 ease-smooth"
                >
                  View Projects
                </a>

                <button
                  type="button"
                  onClick={handleOpenResume}
                  className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-lg button-sm bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] active:scale-[0.98] cursor-pointer transition-all duration-300 ease-smooth"
                >
                  Resume
                </button>

                <span className="inline-flex items-center gap-2 px-3 py-2 min-h-[44px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] caption-4 text-[var(--text-primary)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-terracotta)] shrink-0" aria-hidden="true" />
                  <span>Available for work</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleOutboundClick('github_profile')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-lg caption-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors duration-300 ease-smooth"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>

                <a
                  href={LINKEDIN_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleOutboundClick('linkedin_profile')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-lg caption-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors duration-300 ease-smooth"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>

                <div className="inline-flex items-center max-w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors duration-300 ease-smooth hover:border-[var(--border-hover)]">
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    onClick={() => handleOutboundClick('email_profile')}
                    className="inline-flex items-center gap-1.5 pl-3 pr-2.5 py-1.5 min-h-[44px] min-w-0 caption-4 text-[var(--text-primary)]"
                  >
                    <span className="truncate">{EMAIL_ADDRESS}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <span className="h-5 w-px bg-[var(--border-hairline)] shrink-0" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => handleCopyEmail('email_profile_copy')}
                    aria-label={emailCopied ? 'Email address copied' : 'Copy email address'}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[44px] caption-4 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors duration-200 ease-smooth shrink-0"
                  >
                    {emailCopied ? (
                      <CheckIcon className="w-3.5 h-3.5 text-[var(--accent-cerulean)] shrink-0" />
                    ) : (
                      <CopyIcon className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span aria-live="polite">{emailCopied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Portrait Card */}
            <div className="lg:col-span-5 min-w-0 max-w-[280px] sm:max-w-xs lg:max-w-md xl:max-w-none w-full mx-auto animate-hero-enter-delay">
              <PortraitCard />
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <RevealSection id="projects" ariaLabel="Featured projects" className="space-y-6">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] card-elevated p-5 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="heading-3 font-display text-[var(--text-primary)]">
                  Featured Projects
                </h2>
                <span className="caption-4 text-[var(--text-muted)]">
                  Showing {visibleProjects.length} of {filteredProjects.length}
                  {filteredProjects.length !== projects.length ? ` (${projects.length} total)` : ''}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
                <div className="relative flex-1 md:w-64 min-w-[200px] flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] focus-within:border-[var(--border-hover)] transition-colors duration-200 ease-smooth">
                  <SearchIcon className="w-4 h-4 ml-3 text-[var(--text-muted)] shrink-0" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search projects or stack..."
                    aria-label="Search projects or stack"
                    className="w-full min-h-[42px] px-2.5 py-2 bg-transparent body-6 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      aria-label="Clear project search"
                      className="inline-flex items-center justify-center w-9 h-9 mr-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer transition-colors duration-200 ease-smooth shrink-0"
                    >
                      <XIcon className="w-3.5 h-3.5" />
                    </button>
                  ) : null}
                </div>

                {usingFallbackCatalog && !projectsLoading ? (
                  <button
                    type="button"
                    onClick={handleRetryProjects}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg caption-4 border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer transition-colors duration-200 ease-smooth"
                  >
                    <RefreshIcon className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

            {/* Topic & Stack Filter Pills */}
            <div className="space-y-3" role="region" aria-label="Filter projects by topic or stack">
              {(() => {
                const topicTabs = [
                  { type: 'all', value: 'ALL', label: 'All', count: projects.length },
                  ...filterOptions.topics.map((t) => ({
                    type: 'topic',
                    value: t.value,
                    label: `#${t.value}`,
                    count: t.count,
                  })),
                ];

                return (
                  <div
                    className="flex flex-wrap items-center gap-2"
                    role="tablist"
                    aria-label="Project topic filters"
                  >
                    {topicTabs.map((tab, tabIdx) => {
                      const selected = activeFilter.type === tab.type && activeFilter.value === tab.value;
                      return (
                        <button
                          key={`${tab.type}-${tab.value}`}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          tabIndex={selected ? 0 : -1}
                          onClick={() => handleSelectFilter(tab.type, tab.value)}
                          onKeyDown={(e) => handleFilterTabKeyDown(e, tabIdx, topicTabs)}
                          className={`px-3.5 py-2 min-h-[44px] rounded-lg button-xsm border cursor-pointer active:scale-[0.98] transition-all duration-300 ease-smooth ${selected
                            ? 'border-[var(--border-strong)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                            }`}
                        >
                          {tab.label} ({tab.count})
                        </button>
                      );
                    })}
                  </div>
                );
              })()}

              {filterOptions.stacks.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="caption-4 text-[var(--text-muted)] mr-1">Stack:</span>
                  {filterOptions.stacks.map((tech) => {
                    const selected = activeFilter.type === 'stack' && activeFilter.value === tech.value;
                    return (
                      <button
                        key={`stack-${tech.value}`}
                        type="button"
                        onClick={() => handleSelectFilter('stack', tech.value)}
                        aria-pressed={selected}
                        className={`px-2.5 py-1.5 min-h-[38px] rounded-md caption-4 border cursor-pointer active:scale-[0.98] transition-all duration-300 ease-smooth ${selected
                          ? 'border-[var(--border-strong)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                          }`}
                      >
                        {tech.value} ({tech.count})
                      </button>
                    );
                  })}
                  {activeFilter.type !== 'all' || searchQuery.trim() !== '' ? (
                    <button
                      type="button"
                      onClick={handleResetAllFilters}
                      className="px-2.5 py-1.5 min-h-[38px] rounded-md caption-4 text-[var(--accent-terracotta)] hover:underline cursor-pointer"
                    >
                      Reset filters
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Project Grid */}
            {projectsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Loading projects">
                {[0, 1, 2].map((slot) => (
                  <div key={slot} className={`rounded-xl border border-[var(--border-hairline)] p-4 space-y-4 ${slot === 0 ? 'md:col-span-2' : ''}`}>
                    <div className="h-4 w-32 rounded-sm skeleton-block" />
                    <div className="aspect-[16/9] w-full rounded-lg skeleton-block" />
                    <div className="h-6 w-3/4 rounded-sm skeleton-block" />
                    <div className="h-4 w-full rounded-sm skeleton-block" />
                  </div>
                ))}
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-8 text-center space-y-4">
                <p className="title-3 text-[var(--text-primary)]">
                  No projects match your current search or filter.
                </p>
                <button
                  type="button"
                  onClick={handleResetAllFilters}
                  className="inline-flex items-center px-4 py-2 min-h-[44px] rounded-lg button-sm bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] cursor-pointer transition-colors duration-300 ease-smooth"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {visibleProjects.map((project, idx) => {
                    const globalIndex = showAllProjects
                      ? idx
                      : (safePage - 1) * PROJECTS_PER_PAGE + idx;
                    return (
                      <ProjectCard
                        key={project.id || project.slug}
                        project={project}
                        index={globalIndex}
                        featuredSpan={visibleProjects.length === 3 && idx === 0 && safePage === 1}
                        onInspectReadme={handleInspectReadme}
                        onOutboundClick={handleOutboundClick}
                      />
                    );
                  })}
                </div>

                {filteredProjects.length > PROJECTS_PER_PAGE ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    {!showAllProjects ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={safePage <= 1}
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          className="inline-flex items-center px-3.5 py-2 min-h-[44px] rounded-lg button-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200 ease-smooth"
                        >
                          Previous
                        </button>
                        <span className="px-2 caption-4 text-[var(--text-muted)]">
                          Page {safePage} of {totalPages}
                        </span>
                        <button
                          type="button"
                          disabled={safePage >= totalPages}
                          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                          className="inline-flex items-center px-3.5 py-2 min-h-[44px] rounded-lg button-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200 ease-smooth"
                        >
                          Next
                        </button>
                      </div>
                    ) : (
                      <span className="caption-4 text-[var(--text-muted)]">
                        Displaying all {filteredProjects.length} projects
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setShowAllProjects((prev) => !prev);
                        setCurrentPage(1);
                      }}
                      className="inline-flex items-center px-3.5 py-2 min-h-[44px] rounded-lg button-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] cursor-pointer transition-colors duration-200 ease-smooth"
                    >
                      {showAllProjects ? 'Show paged (6)' : `Show all (${filteredProjects.length})`}
                    </button>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </RevealSection>

        {/* TECHNICAL SKILLS */}
        <RevealSection id="skills" ariaLabel="Technical skills" className="space-y-8">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] card-elevated p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="heading-3 font-display text-[var(--text-primary)]">
                Technical Skills
              </h2>
              <span className="caption-4 text-[var(--text-muted)]">
                {SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0)} technologies
              </span>
            </div>

            <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 space-y-3 transition-[border-color] duration-300 ease-smooth hover:border-[var(--border-hover)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: group.accentDot }}
                        aria-hidden="true"
                      />
                      <h3 className="title-3 font-display text-[var(--text-primary)]">{group.title}</h3>
                    </div>
                    <span className="caption-5 font-medium" style={{ color: group.accentText }}>
                      {group.items.length}
                    </span>
                  </div>
                  <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="caption-4 px-2.5 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Suspense
            fallback={
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-10 min-h-[184px] skeleton-block" />
            }
          >
            <TaglineReveal />
          </Suspense>
        </RevealSection>

        {/* EXPERIENCE & EDUCATION */}
        <RevealSection id="experience" ariaLabel="Experience and education" className="space-y-6">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] card-elevated p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="heading-3 font-display text-[var(--text-primary)]">
                Experience &amp; Education
              </h2>
              <span className="caption-4 text-[var(--text-muted)]">Kerala, India</span>
            </div>

            <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

            <div className="space-y-4">
              <article className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
                <div className="md:col-span-3 min-w-0 space-y-1">
                  <p className="caption-3 text-[var(--accent-terracotta)]">Experience</p>
                  <p className="caption-4 text-[var(--text-primary)]">Oct 2024 – Apr 2025</p>
                  <p className="caption-5 text-[var(--text-muted)]">Kochi, India</p>
                </div>
                <div className="md:col-span-9 min-w-0 space-y-2 max-w-[680px]">
                  <h3 className="title-2 font-display text-[var(--text-primary)]">
                    Full Stack &amp; Cloud Deployment Intern — Luminar Technolab, Kochi
                  </h3>
                  <p className="body-6 text-[var(--text-secondary)]">
                    Developed modular React.js and Node.js features, role based authentication and authorization flows, reusable responsive UI components, and automated Git, Netlify, and cloud deployment workflows.
                  </p>
                </div>
              </article>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
                <article className="min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="caption-3 text-[var(--accent-cerulean)]">Education</p>
                    <span className="caption-4 text-[var(--text-muted)]">Graduated Jul 2024</span>
                  </div>
                  <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />
                  <h3 className="title-2 font-display text-[var(--text-primary)]">
                    B.Tech in Computer Science &amp; Engineering
                  </h3>
                  <p className="body-6 text-[var(--text-secondary)]">
                    College of Engineering, Kallooppara
                  </p>
                </article>

                <article className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="caption-3 text-[var(--accent-ochre)]">Certification</p>
                    <span className="caption-4 text-[var(--text-muted)]">Technical Certification</span>
                  </div>
                  <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />
                  <h3 className="title-2 font-display text-[var(--text-primary)]">
                    Full Stack MERN Web Development &amp; Cloud Deployment
                  </h3>
                  <p className="body-6 text-[var(--text-secondary)]">
                    Production web architecture, RESTful services, and container cloud deployment.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* CONTACT */}
        <RevealSection id="contact" ariaLabel="Contact information" className="space-y-6">
          <div className="relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] card-elevated p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Hidden honeypot input ignored by assistive tech to guard interactive triggers from DOM-filling bots */}
            <input
              ref={contactTrapRef}
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              defaultValue=""
              className="opacity-0 pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
            />
            <div className="space-y-2 max-w-[560px]">
              <h2 className="heading-4 font-display text-[var(--text-primary)]">
                Open to full stack and systems engineering roles
              </h2>
              <p className="body-6 text-[var(--text-secondary)]">
                Reach out directly by email or explore source repositories on GitHub.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                onClick={() => handleOutboundClick('email_contact')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg button-sm bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] active:scale-[0.98] transition-all duration-300 ease-smooth"
              >
                <span>{EMAIL_ADDRESS}</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => handleCopyEmail('email_contact_copy')}
                aria-label={emailCopied ? 'Email address copied' : 'Copy email address'}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg button-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] active:scale-[0.98] cursor-pointer transition-all duration-300 ease-smooth"
              >
                {emailCopied ? (
                  <CheckIcon className="w-4 h-4 text-[var(--accent-cerulean)]" />
                ) : (
                  <CopyIcon className="w-4 h-4" />
                )}
                <span aria-live="polite">{emailCopied ? 'Copied' : 'Copy email'}</span>
              </button>

              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleOutboundClick('linkedin_contact')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg button-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-primary)] active:scale-[0.98] transition-all duration-300 ease-smooth"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--bg-surface)] print:hidden">
        <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />
        <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="caption-3 text-[var(--text-primary)]">
                AX portfolio · Ananthakrishnan
              </p>
              <p className="caption-5 text-[var(--text-muted)]">
                Full Stack Software Engineer · Kerala, India
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 caption-4">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleOutboundClick('github_footer')}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300 ease-smooth"
              >
                GitHub
              </a>
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleOutboundClick('linkedin_footer')}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300 ease-smooth"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                onClick={() => handleOutboundClick('email_footer')}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300 ease-smooth"
              >
                Email
              </a>
              <button
                type="button"
                onClick={() => setPrivacyOpen((prev) => !prev)}
                aria-expanded={privacyOpen}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors duration-300 ease-smooth"
              >
                Privacy
              </button>
              <a
                href="#top"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300 ease-smooth"
              >
                Back to top
              </a>
            </div>
          </div>

          {privacyOpen ? (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 caption-5 text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2">
              <p>
                Theme preference is stored locally in browser storage. Optional PostHog analytics loads only when configured and uses memory persistence without tracking cookies.
              </p>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          ) : null}
        </div>
      </footer>

      {selectedProject ? (
        <Suspense fallback={null}>
          <ReadmeDrawer
            key={selectedProject.slug}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onOutboundClick={handleOutboundClick}
          />
        </Suspense>
      ) : null}

      {resumeOpen ? (
        <Suspense fallback={null}>
          <ResumeModal
            onClose={() => setResumeOpen(false)}
            onOutboundClick={handleOutboundClick}
          />
        </Suspense>
      ) : null}
    </div>
  );
}

export default App;
