function PortalLedgerSchematic() {
  return (
    <g>
      {/* Layered background color planes */}
      <rect
        x="48"
        y="74"
        width="148"
        height="66"
        rx="6"
        fill="var(--accent-cerulean)"
        fillOpacity="var(--art-plane-subtle)"
      />
      <rect
        x="48"
        y="170"
        width="148"
        height="66"
        rx="6"
        fill="var(--accent-ochre-fill)"
        fillOpacity="var(--art-plane-subtle)"
      />
      <rect
        x="422"
        y="76"
        width="172"
        height="158"
        rx="8"
        fill="var(--accent-terracotta)"
        fillOpacity="var(--art-plane-subtle)"
      />

      {/* Topographic corner contour echo */}
      <path
        d="M 526 48 C 556 72, 588 86, 624 94"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
      <path
        d="M 16 254 C 48 262, 76 284, 92 312"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
      />

      {/* Layered orthographic portal gateways */}
      <g className="transition-opacity duration-300 ease-smooth motion-reduce:transition-none opacity-90 group-hover:opacity-100">
        {/* Admin Portal Gateway */}
        <rect
          x="40"
          y="66"
          width="148"
          height="66"
          rx="6"
          fill="var(--bg-surface)"
          fillOpacity="0.88"
          stroke="var(--accent-cerulean)"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <line x1="40" y1="88" x2="188" y2="88" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="54" cy="77" r="2.75" fill="var(--accent-cerulean)" />
        <text x="64" y="81" fill="currentColor" fontSize="10" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="600">
          Admin Portal
        </text>
        <line x1="52" y1="104" x2="144" y2="104" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
        <line x1="52" y1="116" x2="120" y2="116" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />

        {/* Client Portal Gateway */}
        <rect
          x="40"
          y="162"
          width="148"
          height="66"
          rx="6"
          fill="var(--bg-surface)"
          fillOpacity="0.88"
          stroke="var(--accent-ochre-fill)"
          strokeOpacity="0.7"
          strokeWidth="1"
        />
        <line x1="40" y1="184" x2="188" y2="184" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="54" cy="173" r="2.75" fill="var(--accent-ochre-fill)" />
        <text x="64" y="177" fill="currentColor" fontSize="10" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="600">
          Client Portal
        </text>
        <line x1="52" y1="200" x2="150" y2="200" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
        <line x1="52" y1="212" x2="112" y2="212" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      </g>

      {/* Orthogonal routing vectors into RBAC checkpoint */}
      <path d="M 188 99 H 238 V 147 H 262" stroke="var(--accent-cerulean)" strokeOpacity="0.58" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M 188 195 H 238 V 147" stroke="var(--accent-ochre-fill)" strokeOpacity="0.62" strokeWidth="1" strokeDasharray="3 3" />

      {/* RBAC / JWT Middleware Node */}
      <rect
        x="262"
        y="120"
        width="104"
        height="54"
        rx="6"
        fill="var(--bg-surface)"
        fillOpacity="0.92"
        stroke="var(--accent-cerulean)"
        strokeOpacity="0.82"
        strokeWidth="1"
      />
      <circle cx="274" cy="133" r="2" fill="var(--accent-cerulean)" />
      <text x="314" y="146" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        JWT · RBAC
      </text>
      <text x="314" y="161" textAnchor="middle" fill="currentColor" fillOpacity="0.62" fontSize="9" fontFamily="Inter, sans-serif">
        Policy Guard
      </text>

      {/* Vector arrow to Central Policy Ledger */}
      <line x1="366" y1="147" x2="412" y2="147" stroke="var(--accent-terracotta)" strokeOpacity="0.8" strokeWidth="1" />
      <path
        d="M 406 143 L 412 147 L 406 151"
        stroke="var(--accent-terracotta)"
        strokeOpacity="0.85"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central Policy Ledger Block */}
      <rect
        x="414"
        y="68"
        width="172"
        height="158"
        rx="8"
        fill="var(--bg-surface)"
        fillOpacity="0.9"
        stroke="var(--accent-terracotta)"
        strokeOpacity="0.78"
        strokeWidth="1"
      />
      <line x1="414" y1="98" x2="586" y2="98" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      <circle cx="430" cy="83" r="3" fill="var(--accent-terracotta)" />
      <text x="440" y="87" fill="currentColor" fontSize="10.5" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="600">
        Policy Ledger
      </text>

      {/* Ledger rows */}
      <rect x="428" y="112" width="144" height="22" rx="4" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="438" cy="123" r="2" fill="var(--accent-cerulean)" />
      <line x1="448" y1="123" x2="554" y2="123" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />

      <rect x="428" y="142" width="144" height="22" rx="4" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="438" cy="153" r="2" fill="var(--accent-ochre-fill)" />
      <line x1="448" y1="153" x2="544" y2="153" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />

      <rect x="428" y="172" width="144" height="22" rx="4" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="438" cy="183" r="2" fill="var(--accent-terracotta)" />
      <line x1="448" y1="183" x2="558" y2="183" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />

      <text x="428" y="212" fill="currentColor" fillOpacity="0.6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        MongoDB · Render REST
      </text>
    </g>
  );
}

function AstLlvmSchematic() {
  return (
    <g>
      {/* Subtle color geometric backdrop planes */}
      <circle
        cx="320"
        cy="158"
        r="96"
        fill="var(--accent-ochre-fill)"
        fillOpacity="var(--art-plane-subtle)"
      />
      <rect
        x="68"
        y="230"
        width="154"
        height="52"
        rx="6"
        fill="var(--accent-cerulean)"
        fillOpacity="var(--art-plane-subtle)"
      />
      <rect
        x="426"
        y="230"
        width="154"
        height="52"
        rx="6"
        fill="var(--accent-terracotta)"
        fillOpacity="var(--art-plane-subtle)"
      />

      {/* Contour & crosshair ticks */}
      <path d="M 16 106 C 54 92, 82 68, 96 48" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      <path d="M 550 84 H 566 M 558 76 V 92" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />

      {/* Root Program AST Node */}
      <rect
        x="260"
        y="64"
        width="120"
        height="36"
        rx="6"
        fill="var(--bg-surface)"
        fillOpacity="0.92"
        stroke="var(--accent-terracotta)"
        strokeOpacity="0.82"
        strokeWidth="1"
      />
      <circle cx="274" cy="82" r="2.75" fill="var(--accent-terracotta)" />
      <text x="326" y="86" textAnchor="middle" fill="currentColor" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        AST::Program
      </text>

      {/* Orthogonal tree branches */}
      <path d="M 320 100 V 118 H 170 V 134" stroke="var(--accent-cerulean)" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M 320 118 H 470 V 134" stroke="var(--accent-ochre-fill)" strokeOpacity="0.6" strokeWidth="1" />

      {/* Mid-level AST nodes */}
      <rect
        x="114"
        y="134"
        width="112"
        height="34"
        rx="6"
        fill="var(--bg-surface)"
        fillOpacity="0.9"
        stroke="var(--accent-cerulean)"
        strokeOpacity="0.8"
        strokeWidth="1"
      />
      <circle cx="127" cy="151" r="2.5" fill="var(--accent-cerulean)" />
      <text x="174" y="155" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Lexer &amp; Parse
      </text>

      <rect
        x="414"
        y="134"
        width="112"
        height="34"
        rx="6"
        fill="var(--bg-surface)"
        fillOpacity="0.9"
        stroke="var(--accent-ochre-fill)"
        strokeOpacity="0.82"
        strokeWidth="1"
      />
      <circle cx="427" cy="151" r="2.5" fill="var(--accent-ochre-fill)" />
      <text x="474" y="155" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="JetBrains Mono, monospace">
        SymTable
      </text>

      {/* Branches down to leaf check + codegen */}
      <path d="M 170 168 V 184 H 112 V 198" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M 170 184 H 250 V 198" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M 470 168 V 184 H 390 V 198" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M 470 184 H 528 V 198" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />

      {/* Leaf nodes converging into LLVM IR registers */}
      <circle cx="112" cy="202" r="3" fill="var(--accent-cerulean)" />
      <circle cx="250" cy="202" r="3" fill="currentColor" fillOpacity="0.45" />
      <circle cx="390" cy="202" r="3" fill="var(--accent-ochre-fill)" />
      <circle cx="528" cy="202" r="3" fill="var(--accent-terracotta)" />

      <line x1="112" y1="205" x2="112" y2="225" stroke="var(--accent-cerulean)" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="320" y1="205" x2="320" y2="225" stroke="var(--accent-ochre-fill)" strokeOpacity="0.65" strokeWidth="1" />
      <line x1="528" y1="205" x2="528" y2="225" stroke="var(--accent-terracotta)" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="3 3" />

      {/* Structured LLVM IR Register Blocks */}
      <rect
        x="64"
        y="226"
        width="154"
        height="52"
        rx="6"
        fill="var(--bg-surface)"
        fillOpacity="0.88"
        stroke="var(--accent-cerulean)"
        strokeOpacity="0.72"
        strokeWidth="1"
      />
      <text x="78" y="246" fill="var(--accent-cerulean)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        %r0 = alloca i32
      </text>
      <text x="78" y="264" fill="currentColor" fillOpacity="0.62" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        static type verified
      </text>

      <rect
        x="242"
        y="226"
        width="156"
        height="52"
        rx="6"
        fill="var(--bg-surface)"
        fillOpacity="0.88"
        stroke="var(--accent-ochre-fill)"
        strokeOpacity="0.8"
        strokeWidth="1"
      />
      <text x="256" y="246" fill="var(--accent-ochre)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        %r1 = call @cyrus
      </text>
      <text x="256" y="264" fill="currentColor" fillOpacity="0.62" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Python + Mojo pass
      </text>

      <rect
        x="422"
        y="226"
        width="154"
        height="52"
        rx="6"
        fill="var(--bg-surface)"
        fillOpacity="0.88"
        stroke="var(--accent-terracotta)"
        strokeOpacity="0.78"
        strokeWidth="1"
      />
      <text x="436" y="246" fill="var(--accent-terracotta)" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        ret i32 %r1
      </text>
      <text x="436" y="264" fill="currentColor" fillOpacity="0.62" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LLVM IR target
      </text>
    </g>
  );
}

function OrbitalKernelSchematic() {
  return (
    <g>
      {/* Layered geometric orbital color washes */}
      <circle
        cx="320"
        cy="176"
        r="112"
        fill="var(--accent-cerulean)"
        fillOpacity="var(--art-plane-subtle)"
      />
      <circle
        cx="320"
        cy="176"
        r="74"
        fill="var(--accent-ochre-fill)"
        fillOpacity="var(--art-plane-subtle)"
      />

      {/* Orbital rings */}
      <circle
        cx="320"
        cy="176"
        r="112"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <circle
        cx="320"
        cy="176"
        r="76"
        stroke="var(--accent-ochre-fill)"
        strokeOpacity="0.45"
        strokeWidth="1"
        className="transition-opacity duration-300 ease-smooth motion-reduce:transition-none group-hover:stroke-opacity-80"
      />

      {/* Radial spoke vectors to specialized tool nodes */}
      <line x1="176" y1="106" x2="264" y2="150" stroke="var(--accent-cerulean)" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="464" y1="106" x2="376" y2="150" stroke="var(--accent-ochre-fill)" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="176" y1="246" x2="264" y2="202" stroke="currentColor" strokeOpacity="0.34" strokeWidth="1" />
      <line x1="464" y1="246" x2="376" y2="202" stroke="var(--accent-terracotta)" strokeOpacity="0.68" strokeWidth="1" strokeDasharray="3 3" />

      {/* Central Persistent Memory Core */}
      <rect
        x="264"
        y="140"
        width="112"
        height="72"
        rx="10"
        fill="var(--bg-surface)"
        fillOpacity="0.94"
        stroke="var(--accent-terracotta)"
        strokeOpacity="0.85"
        strokeWidth="1"
      />
      <rect
        x="270"
        y="146"
        width="100"
        height="60"
        rx="7"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <circle cx="320" cy="162" r="3.25" fill="var(--accent-terracotta)" />
      <text x="320" y="180" textAnchor="middle" fill="currentColor" fontSize="10.5" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontWeight="600">
        Memory Core
      </text>
      <text x="320" y="195" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Second Brain
      </text>

      {/* Specialized Tool Nodes */}
      <rect x="64" y="84" width="112" height="42" rx="6" fill="var(--bg-surface)" fillOpacity="0.9" stroke="var(--accent-cerulean)" strokeOpacity="0.78" strokeWidth="1" />
      <circle cx="78" cy="105" r="2.75" fill="var(--accent-cerulean)" />
      <text x="90" y="109" fill="currentColor" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Intent Router
      </text>

      <rect x="464" y="84" width="112" height="42" rx="6" fill="var(--bg-surface)" fillOpacity="0.9" stroke="var(--accent-ochre-fill)" strokeOpacity="0.82" strokeWidth="1" />
      <circle cx="478" cy="105" r="2.75" fill="var(--accent-ochre-fill)" />
      <text x="490" y="109" fill="currentColor" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Knowledge Vault
      </text>

      <rect x="64" y="226" width="112" height="42" rx="6" fill="var(--bg-surface)" fillOpacity="0.9" stroke="currentColor" strokeOpacity="0.34" strokeWidth="1" />
      <circle cx="78" cy="247" r="2.75" fill="var(--accent-cerulean)" />
      <text x="90" y="251" fill="currentColor" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Worker Pool
      </text>

      <rect x="464" y="226" width="112" height="42" rx="6" fill="var(--bg-surface)" fillOpacity="0.9" stroke="var(--accent-terracotta)" strokeOpacity="0.78" strokeWidth="1" />
      <circle cx="478" cy="247" r="2.75" fill="var(--accent-terracotta)" />
      <text x="490" y="251" fill="currentColor" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Tool Verify
      </text>
    </g>
  );
}

function DefaultModularSchematic({ stack = [] }) {
  const summary = stack.slice(0, 3).join(' · ') || 'API · Services · Store';
  return (
    <g>
      <rect x="70" y="128" width="136" height="72" rx="6" fill="var(--accent-cerulean)" fillOpacity="var(--art-plane-subtle)" stroke="var(--accent-cerulean)" strokeOpacity="0.75" strokeWidth="1" />
      <text x="138" y="168" textAnchor="middle" fill="currentColor" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
        Interface
      </text>
      <line x1="206" y1="164" x2="252" y2="164" stroke="currentColor" strokeOpacity="0.34" strokeWidth="1" />
      <rect x="252" y="128" width="136" height="72" rx="6" fill="var(--accent-terracotta)" fillOpacity="var(--art-plane-subtle)" stroke="var(--accent-terracotta)" strokeOpacity="0.75" strokeWidth="1" />
      <text x="320" y="168" textAnchor="middle" fill="currentColor" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
        Core Service
      </text>
      <line x1="388" y1="164" x2="434" y2="164" stroke="currentColor" strokeOpacity="0.34" strokeWidth="1" />
      <rect x="434" y="128" width="136" height="72" rx="6" fill="var(--accent-ochre-fill)" fillOpacity="var(--art-plane-subtle)" stroke="var(--accent-ochre-fill)" strokeOpacity="0.8" strokeWidth="1" />
      <text x="502" y="168" textAnchor="middle" fill="currentColor" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
        Data Store
      </text>
      <text x="320" y="252" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10" fontFamily="JetBrains Mono, monospace">
        {summary}
      </text>
    </g>
  );
}

export function ProjectSchematic({ project, index }) {
  const num = String(index + 1).padStart(2, '0');
  const patternId = `schematic-grid-${project.id || project.slug}`;

  return (
    <div
      className="relative w-full aspect-[16/9] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] overflow-hidden select-none transition-[border-color] duration-300 ease-smooth motion-reduce:transition-none group-hover:border-[var(--border-hover)]"
      role="img"
      aria-label={`${project.title} architectural schematic`}
    >
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full block text-[var(--text-primary)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="640" height="360" fill={`url(#${patternId})`} />

        {/* 1px outer frame & header rule */}
        <rect x="16" y="16" width="608" height="328" rx="8" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        <line x1="16" y1="48" x2="624" y2="48" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />

        {/* Minimal drafting coordinate bar */}
        <circle cx="34" cy="32" r="2.75" fill="var(--accent-terracotta)" />
        <circle cx="45" cy="32" r="2.75" fill="var(--accent-ochre-fill)" />
        <circle cx="56" cy="32" r="2.75" fill="var(--accent-cerulean)" />
        <text
          x="70"
          y="35.5"
          fill="currentColor"
          fillOpacity="0.72"
          fontSize="10"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontWeight="600"
        >
          {num} · Architectural Schematic
        </text>
        <text
          x="606"
          y="35.5"
          textAnchor="end"
          fill="currentColor"
          fillOpacity="0.48"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          {project.slug}
        </text>

        {project.slug === 'insurance-management-platform' ? (
          <PortalLedgerSchematic />
        ) : project.slug === 'cyrus' ? (
          <AstLlvmSchematic />
        ) : project.slug === 'ax-os' ? (
          <OrbitalKernelSchematic />
        ) : (
          <DefaultModularSchematic stack={project.stack} />
        )}

        {/* 1px bottom registration rule */}
        <line x1="16" y1="312" x2="624" y2="312" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
        <text x="32" y="332" fill="currentColor" fillOpacity="0.48" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          SCALE 1:1
        </text>
        <text x="606" y="332" textAnchor="end" fill="currentColor" fillOpacity="0.48" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          @ananth26x
        </text>
      </svg>
    </div>
  );
}
