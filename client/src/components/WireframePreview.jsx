import { useState } from 'react';

function ArchitectureDiagram({ project, index }) {
  const num = String(index + 1).padStart(2, '0');
  const isCompiler = project.slug === 'cyrus' || project.topics?.includes('compilers');
  const isAutomation = project.slug === 'ax-os' || project.topics?.includes('agentic');
  const primaryStack = (project.stack || []).slice(0, 4);

  return (
    <div
      className="relative w-full aspect-[16/9] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] overflow-hidden select-none"
      role="img"
      aria-label={`${project.title} architecture diagram`}
    >
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full block text-[var(--text-primary)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${project.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.75" />
          </pattern>
        </defs>

        <rect width="640" height="360" fill={`url(#grid-${project.id})`} />
        <rect x="20" y="20" width="600" height="320" rx="8" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="20" y1="56" x2="620" y2="56" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />

        <circle cx="38" cy="38" r="4" fill="var(--accent-terracotta)" />
        <circle cx="52" cy="38" r="4" fill="var(--accent-ochre-fill)" />
        <circle cx="66" cy="38" r="4" fill="var(--accent-cerulean)" />
        <text
          x="82"
          y="42"
          fill="currentColor"
          fillOpacity="0.82"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontWeight="600"
        >
          {num} · Architecture Overview
        </text>
        <text
          x="602"
          y="42"
          textAnchor="end"
          fill="currentColor"
          fillOpacity="0.5"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          {project.slug}
        </text>

        {isCompiler ? (
          <g>
            <rect x="48" y="108" width="114" height="60" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
            <text x="105" y="134" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Lexer
            </text>
            <text x="105" y="152" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Tokens
            </text>

            <line x1="162" y1="138" x2="202" y2="138" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.25" />

            <rect x="202" y="108" width="114" height="60" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
            <text x="259" y="134" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Parser &amp; AST
            </text>
            <text x="259" y="152" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Symbol Table
            </text>

            <line x1="316" y1="138" x2="356" y2="138" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.25" />

            <rect x="356" y="108" width="114" height="60" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
            <text x="413" y="134" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Type Checker
            </text>
            <text x="413" y="152" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Python + Mojo
            </text>

            <line x1="470" y1="138" x2="510" y2="138" stroke="var(--accent-cerulean)" strokeWidth="1.5" />

            <rect x="510" y="108" width="82" height="60" rx="6" stroke="var(--accent-cerulean)" strokeWidth="1.5" />
            <text x="551" y="142" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              LLVM IR
            </text>

            <rect x="48" y="204" width="544" height="72" rx="6" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
            <text x="68" y="232" fill="currentColor" fillOpacity="0.7" fontSize="11" fontFamily="JetBrains Mono, monospace">
              $ cyrus program.cy --emit=llvm-ir --check-types
            </text>
            <text x="68" y="254" fill="var(--accent-cerulean)" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Static types verified · LLVM IR target ready
            </text>
          </g>
        ) : isAutomation ? (
          <g>
            <rect x="234" y="88" width="172" height="60" rx="6" stroke="var(--accent-ochre-fill)" strokeWidth="1.5" />
            <text x="320" y="114" textAnchor="middle" fill="currentColor" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              AX OS Core
            </text>
            <text x="320" y="133" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Agent Orchestration
            </text>

            <line x1="320" y1="148" x2="320" y2="180" stroke="var(--accent-ochre-fill)" strokeWidth="1.5" />
            <line x1="126" y1="180" x2="514" y2="180" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.25" />
            <line x1="126" y1="180" x2="126" y2="204" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.25" />
            <line x1="320" y1="180" x2="320" y2="204" stroke="var(--accent-ochre-fill)" strokeWidth="1.5" />
            <line x1="514" y1="180" x2="514" y2="204" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.25" />

            <rect x="48" y="204" width="152" height="72" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
            <text x="124" y="234" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Second Brain
            </text>
            <text x="124" y="254" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Persistent Store
            </text>

            <rect x="244" y="204" width="152" height="72" rx="6" stroke="var(--accent-ochre-fill)" strokeWidth="1.25" />
            <text x="320" y="234" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Worker Queue
            </text>
            <text x="320" y="254" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Task Routing
            </text>

            <rect x="440" y="204" width="152" height="72" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
            <text x="516" y="234" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              API Bridge
            </text>
            <text x="516" y="254" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
              REST Services
            </text>
          </g>
        ) : (
          <g>
            <rect x="48" y="94" width="154" height="118" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
            <text x="66" y="120" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Admin &amp; Client UI
            </text>
            <line x1="66" y1="134" x2="184" y2="134" stroke="currentColor" strokeOpacity="0.18" />
            <rect x="66" y="148" width="118" height="16" rx="3" stroke="currentColor" strokeOpacity="0.25" />
            <rect x="66" y="172" width="84" height="16" rx="3" stroke="currentColor" strokeOpacity="0.25" />

            <line x1="202" y1="153" x2="244" y2="153" stroke="var(--accent-terracotta)" strokeWidth="1.5" />

            <rect x="244" y="94" width="152" height="118" rx="6" stroke="var(--accent-terracotta)" strokeWidth="1.5" />
            <text x="262" y="120" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Express + RBAC
            </text>
            <line x1="262" y1="134" x2="378" y2="134" stroke="currentColor" strokeOpacity="0.2" />
            <text x="262" y="156" fill="currentColor" fillOpacity="0.7" fontSize="10" fontFamily="JetBrains Mono, monospace">
              JWT Policy Guard
            </text>
            <text x="262" y="176" fill="currentColor" fillOpacity="0.7" fontSize="10" fontFamily="JetBrains Mono, monospace">
              CRUD Endpoints
            </text>

            <line x1="396" y1="153" x2="438" y2="153" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.25" />

            <rect x="438" y="94" width="154" height="118" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
            <text x="456" y="120" fill="currentColor" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              MongoDB + Render
            </text>
            <line x1="456" y1="134" x2="574" y2="134" stroke="currentColor" strokeOpacity="0.18" />
            <rect x="456" y="148" width="118" height="16" rx="3" stroke="currentColor" strokeOpacity="0.25" />
            <rect x="456" y="172" width="96" height="16" rx="3" stroke="currentColor" strokeOpacity="0.25" />

            <rect x="48" y="234" width="544" height="46" rx="6" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
            <text x="68" y="261" fill="currentColor" fillOpacity="0.7" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Stack: {primaryStack.join(' · ')}
            </text>
          </g>
        )}

        <line x1="20" y1="306" x2="620" y2="306" stroke="currentColor" strokeOpacity="0.14" />
        <text x="36" y="328" fill="currentColor" fillOpacity="0.55" fontSize="10" fontFamily="Inter, sans-serif">
          Open Source · GitHub
        </text>
        <text x="604" y="328" textAnchor="end" fill="currentColor" fillOpacity="0.55" fontSize="10" fontFamily="JetBrains Mono, monospace">
          @ananth26x
        </text>
      </svg>
    </div>
  );
}

export function WireframePreview({ project, index }) {
  const [imgFailed, setImgFailed] = useState(!project.previewImage);

  if (imgFailed) {
    return <ArchitectureDiagram project={project} index={index} />;
  }

  return (
    <div className="relative w-full aspect-[16/9] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] overflow-hidden">
      <img
        src={project.previewImage}
        alt={`${project.title} visual preview`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover block"
      />
    </div>
  );
}
