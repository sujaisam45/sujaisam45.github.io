import type { Project } from '../data/content'

export function ProjectGlyph({ glyph, color, size = 44 }: { glyph: Project['glyph']; color: string; size?: number }) {
  const common = { stroke: color, strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      {glyph === 'detect' && (
        <g {...common}>
          <path d="M6 14V6h8M34 6h8v8M42 34v8h-8M14 42H6v-8" />
          <path d="M17 20h14l-2 16H19z" />
          <path d="M15 20h18M21 16h6" />
        </g>
      )}
      {glyph === 'hand' && (
        <g {...common}>
          <path d="M16 26V12a2.5 2.5 0 0 1 5 0v11M21 22V9a2.5 2.5 0 0 1 5 0v13M26 22V11a2.5 2.5 0 0 1 5 0v13M31 24v-7a2.5 2.5 0 0 1 5 0v11c0 8-5 13-12 13-5 0-8-3-11-8l-4-7a2.4 2.4 0 0 1 4-2.6L16 26" />
        </g>
      )}
      {glyph === 'pulse' && (
        <g {...common}>
          <path d="M4 26h9l4-10 6 20 5-14 3 4h13" />
          <circle cx="24" cy="24" r="20" opacity=".35" />
        </g>
      )}
      {glyph === 'agents' && (
        <g {...common}>
          <circle cx="24" cy="10" r="5" />
          <circle cx="10" cy="36" r="5" />
          <circle cx="38" cy="36" r="5" />
          <path d="M21 14.5 13 31.5M27 14.5l8 17M15 36h18" />
        </g>
      )}
      {glyph === 'spine' && (
        <g {...common}>
          <rect x="17" y="4" width="14" height="7" rx="3" />
          <rect x="16" y="14.5" width="16" height="7" rx="3" />
          <rect x="15.5" y="25" width="17" height="7" rx="3" />
          <rect x="15" y="35.5" width="18" height="8" rx="3" />
          <path d="M8 18c3 0 4 2 4 4M40 18c-3 0-4 2-4 4" opacity=".6" />
        </g>
      )}
    </svg>
  )
}
