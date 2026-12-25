import { ThemeMode } from '../data/portfolio';

interface BlueprintBackgroundProps {
  theme: ThemeMode;
}

export function BlueprintBackground({ theme }: BlueprintBackgroundProps) {
  if (theme === 'dark') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-grid-lines"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden paper-root"
      aria-hidden="true"
    >
      {/* Pencil-Drawn Black Grid Background Layer */}
      <svg
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <filter id="pencil-texture" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves={3}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={1.6}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <pattern
            id="pencil-grid"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            {/* Minor hand-sketched graphite lines (20px subdivisions) */}
            <g filter="url(#pencil-texture)" stroke="#11111b" fill="none">
              <path
                d="M 20 0 L 20 80 M 40 0 L 40 80 M 60 0 L 60 80"
                strokeWidth={0.6}
                strokeOpacity={0.14}
              />
              <path
                d="M 0 20 L 80 20 M 0 40 L 80 40 M 0 60 L 80 60"
                strokeWidth={0.6}
                strokeOpacity={0.14}
              />
              {/* Major pencil-drawn black grid lines (80px) with double-stroke graphite feel */}
              <path
                d="M 0 0 L 0 80 M 0 0 L 80 0"
                strokeWidth={1.15}
                strokeOpacity={0.34}
              />
              <path
                d="M 0.5 0 L 0.5 80 M 0 0.5 L 80 0.5"
                strokeWidth={0.5}
                strokeOpacity={0.18}
                strokeDasharray="12 4 6 3"
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pencil-grid)" />
      </svg>

      {/* Blueprint Technical Schematics Layer */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1280 860"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#1d4ed8" fill="none" strokeOpacity={0.24}>
          {/* Blueprint 1: Isometric Tiling Compositor / Window Schematic (Top Right) */}
          <g transform="translate(890, 64)">
            <rect
              x={0}
              y={0}
              width={320}
              height={220}
              rx={4}
              strokeWidth={1.2}
              strokeDasharray="6 4"
            />
            <rect x={16} y={16} width={170} height={188} strokeWidth={1.5} />
            <rect x={198} y={16} width={106} height={88} strokeWidth={1.5} />
            <rect x={198} y={116} width={106} height={88} strokeWidth={1.5} />
            <line
              x1={-24}
              y1={110}
              x2={344}
              y2={110}
              strokeWidth={0.8}
              strokeDasharray="4 4"
            />
            <line
              x1={160}
              y1={-24}
              x2={160}
              y2={244}
              strokeWidth={0.8}
              strokeDasharray="4 4"
            />
            <circle
              cx={160}
              cy={110}
              r={48}
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            <circle cx={16} cy={16} r={4} fill="#1d4ed8" fillOpacity={0.25} />
            <circle cx={304} cy={204} r={4} fill="#1d4ed8" fillOpacity={0.25} />
            <text
              x={6}
              y={-8}
              fill="#1d4ed8"
              fillOpacity={0.45}
              fontFamily="JetBrains Mono, monospace"
              fontSize={10}
            >
              FIG 01 // WAYLAND_TILING_SPEC [320x220]
            </text>
            <text
              x={204}
              y={34}
              fill="#1d4ed8"
              fillOpacity={0.45}
              fontFamily="JetBrains Mono, monospace"
              fontSize={9}
            >
              GAP: 12px
            </text>
          </g>

          {/* Blueprint 2: Cryptographic / Memory Stack Schematic (Bottom Left) */}
          <g transform="translate(24, 520)">
            <circle
              cx={140}
              cy={140}
              r={110}
              strokeWidth={1.2}
              strokeDasharray="8 4"
            />
            <circle cx={140} cy={140} r={72} strokeWidth={1.4} />
            <circle cx={140} cy={140} r={24} strokeWidth={1} />
            <line
              x1={0}
              y1={140}
              x2={280}
              y2={140}
              strokeWidth={0.9}
              strokeDasharray="4 4"
            />
            <line
              x1={140}
              y1={0}
              x2={140}
              y2={280}
              strokeWidth={0.9}
              strokeDasharray="4 4"
            />
            <path
              d="M 140 30 L 235 85 L 235 195 L 140 250 L 45 195 L 45 85 Z"
              strokeWidth={1.2}
            />
            <path d="M 235 85 L 290 55 L 360 55" strokeWidth={1} />
            <circle cx={360} cy={55} r={3} fill="#1d4ed8" fillOpacity={0.4} />
            <text
              x={294}
              y={47}
              fill="#1d4ed8"
              fillOpacity={0.48}
              fontFamily="JetBrains Mono, monospace"
              fontSize={10}
            >
              AES-256 // BLOCK_RING
            </text>
            <text
              x={8}
              y={298}
              fill="#1d4ed8"
              fillOpacity={0.45}
              fontFamily="JetBrains Mono, monospace"
              fontSize={10}
            >
              R=110mm // SCALE 1:1
            </text>
          </g>

          {/* Blueprint 3: Mechanical Keycap / Hardware Register Schematic (Bottom Right) */}
          <g transform="translate(960, 620)">
            <rect x={0} y={0} width={260} height={160} strokeWidth={1.3} />
            <rect x={18} y={18} width={52} height={52} rx={6} strokeWidth={1.2} />
            <rect x={82} y={18} width={52} height={52} rx={6} strokeWidth={1.2} />
            <rect x={146} y={18} width={96} height={52} rx={6} strokeWidth={1.2} />
            <rect
              x={18}
              y={84}
              width={136}
              height={56}
              rx={6}
              strokeWidth={1.2}
              strokeDasharray="5 3"
            />
            <rect x={166} y={84} width={76} height={56} rx={6} strokeWidth={1.2} />
            <path d="M 0 180 L 260 180" strokeWidth={1} />
            <path d="M 0 175 L 0 185 M 260 175 L 260 185" strokeWidth={1.2} />
            <text
              x={86}
              y={196}
              fill="#1d4ed8"
              fillOpacity={0.48}
              fontFamily="JetBrains Mono, monospace"
              fontSize={10}
            >
              260.0 mm // PCB_KEY
            </text>
          </g>

          {/* Blueprint 4: Drafting Crosshairs & Corner Marks */}
          <g strokeWidth={1} strokeOpacity={0.35}>
            <path d="M 40 100 L 64 100 M 52 88 L 52 112" />
            <path d="M 1216 810 L 1240 810 M 1228 798 L 1228 822" />
            <circle cx={52} cy={100} r={8} />
            <circle cx={1228} cy={810} r={8} />
          </g>
        </g>
      </svg>
    </div>
  );
}
