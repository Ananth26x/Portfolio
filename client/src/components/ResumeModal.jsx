import { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, AxLogoMark, XIcon } from './Icons.jsx';

export function ResumeModal({ onClose, onOutboundClick }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 print:static print:block print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <button
        type="button"
        aria-label="Close resume modal"
        onClick={onClose}
        className="animate-backdrop-in fixed inset-0 bg-[#121316]/60 backdrop-blur-xs cursor-pointer print:hidden"
      />

      <div className="print-resume-dossier animate-modal-in relative z-10 w-full max-w-3xl 2xl:max-w-4xl max-h-[94dvh] sm:max-h-[90dvh] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] flex flex-col shadow-xl print:static print:w-full print:max-w-none print:max-h-none print:rounded-none print:border-0 print:shadow-none print:bg-white print:text-[#1A1918]">
        {/* Top Modal Header */}
        <div className="px-3.5 sm:px-6 py-3 bg-[var(--bg-primary)] rounded-t-2xl flex items-center justify-between gap-2 sm:gap-3 print:hidden">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center px-2 py-1 rounded-lg bg-[#181B18] text-[#FCFDF9] border border-[var(--border-hairline)] shrink-0">
              <AxLogoMark className="w-6 h-3.5" />
            </span>
            <span id="resume-modal-title" className="caption-3 text-[var(--text-primary)] truncate">
              Ananthakrishnan — Resume
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-2 min-h-[44px] rounded-lg button-xsm bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] cursor-pointer active:scale-[0.98] transition-all duration-300 ease-smooth whitespace-nowrap"
            >
              Print / Save PDF
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] cursor-pointer active:scale-[0.98] transition-all duration-300 ease-smooth"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-[var(--border-hairline)] print:hidden" aria-hidden="true" />

        {/* Scrollable 1-Page Resume Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 print:overflow-visible print:p-0">
          <div className="space-y-2">
            <h2 className="heading-4 font-display">Ananthakrishnan</h2>
            <p className="body-5 text-[var(--text-primary)]">
              Full Stack Software Engineer
            </p>
            <p className="body-6 text-[var(--text-secondary)]">
              Based in Kerala, India. Developing full stack MERN web platforms, RESTful APIs, and automated cloud deployments with clean architecture and daily utility.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 caption-4 text-[var(--text-muted)]">
              <span>Kottayam, India</span>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:axananthan@outlook.com"
                onClick={() => onOutboundClick('email_resume')}
                className="underline decoration-[var(--border-hairline)] underline-offset-4 text-[var(--text-primary)]"
              >
                axananthan@outlook.com
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/Ananth26x"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOutboundClick('github_resume')}
                className="inline-flex items-center gap-1 underline decoration-[var(--border-hairline)] underline-offset-4 text-[var(--text-primary)]"
              >
                <span>github.com/Ananth26x</span>
                <ArrowUpRightIcon className="w-3 h-3 print:hidden" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://linkedin.com/in/ananth26x"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOutboundClick('linkedin_resume')}
                className="inline-flex items-center gap-1 underline decoration-[var(--border-hairline)] underline-offset-4 text-[var(--text-primary)]"
              >
                <span>linkedin.com/in/ananth26x</span>
                <ArrowUpRightIcon className="w-3 h-3 print:hidden" />
              </a>
            </div>
          </div>

          <div className="h-px w-full bg-[var(--border-hairline)]" aria-hidden="true" />

          {/* Experience */}
          <div className="space-y-2 break-inside-avoid">
            <p className="caption-3 uppercase text-[var(--accent-terracotta)]">Experience</p>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 space-y-1.5 print:bg-white">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="title-4 text-[var(--text-primary)]">
                  Full Stack &amp; Cloud Deployment Intern — Luminar Technolab, Kochi
                </p>
                <span className="caption-5 text-[var(--text-muted)]">Oct 2024 – Apr 2025</span>
              </div>
              <p className="body-6 text-[var(--text-secondary)]">
                Built modular React.js and Node.js features, role based authentication and authorization flows, reusable responsive UI components, and Git, Netlify, and cloud deployment workflows.
              </p>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-2">
            <p className="caption-3 uppercase text-[var(--accent-cerulean)]">Featured Projects</p>
            <div className="space-y-2">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3.5 space-y-1 break-inside-avoid print:bg-white">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="title-4">Insurance Management Platform</p>
                  <span className="caption-5 text-[var(--text-muted)]">Oct 2026</span>
                </div>
                <p className="caption-2 text-[var(--text-secondary)]">
                  MERN web application with separate Admin and Client portals, JWT authentication, role based access control, and policy CRUD REST APIs deployed on Render.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3.5 space-y-1 break-inside-avoid print:bg-white">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="title-4">Cyrus — Custom Programming Language</p>
                  <span className="caption-5 text-[var(--text-muted)]">Sep 2024</span>
                </div>
                <p className="caption-2 text-[var(--text-secondary)]">
                  Custom lexer, recursive descent parser generating ASTs, scoped symbol table, static type checker, and Python + Mojo compiler pipeline targeting LLVM IR.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3.5 space-y-1 break-inside-avoid print:bg-white">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="title-4">AX OS — Agentic Operating System</p>
                  <span className="caption-5 text-[var(--text-muted)]">Dec 2026</span>
                </div>
                <p className="caption-2 text-[var(--text-secondary)]">
                  Multi-service orchestration and persistent knowledge architecture.
                </p>
              </div>
            </div>
          </div>

          {/* Education & Certification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 break-inside-avoid">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3.5 space-y-1 print:bg-white">
              <p className="caption-3 uppercase text-[var(--accent-ochre)]">Education</p>
              <p className="title-4">B.Tech in Computer Science &amp; Engineering</p>
              <p className="caption-2 text-[var(--text-secondary)]">College of Engineering, Kallooppara</p>
              <p className="caption-5 text-[var(--text-muted)]">Graduated Jul 2024</p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3.5 space-y-1 print:bg-white">
              <p className="caption-3 uppercase text-[var(--accent-cerulean)]">Certification</p>
              <p className="title-4">Full Stack MERN Web Development &amp; Cloud Deployment</p>
              <p className="caption-5 text-[var(--text-muted)]">Technical Certification</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
