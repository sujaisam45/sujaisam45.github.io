import type { CSSProperties } from 'react'
import type { RobotId } from '../data/content'

export type Action2D = 'type' | 'think' | 'build' | 'carry' | 'wave' | 'idle'

/**
 * Flat SVG twin of the 3D robot. Same proportions, colours and accessories,
 * so the identity holds in the 2D fallback, the dock and the panels.
 */
export function Robot2D({
  id,
  accent,
  action = 'idle',
  happy = false,
  talking = false,
  size = 120,
  className = '',
  headOnly = false,
}: {
  id: RobotId
  accent: string
  action?: Action2D
  happy?: boolean
  talking?: boolean
  size?: number
  className?: string
  headOnly?: boolean
}) {
  const gid = `r2d-${id}`
  const vb = headOnly ? '14 0 92 84' : '0 0 120 160'
  const act = happy ? 'wave' : action
  return (
    <svg
      viewBox={vb}
      width={size}
      height={headOnly ? size * (84 / 92) : size * (160 / 120)}
      className={`r2d r2d-${act} ${className}`}
      style={{ '--accent': accent } as CSSProperties}
      aria-hidden
    >
      <defs>
        <linearGradient id={`${gid}-shell`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#e7ebfb" />
          <stop offset="1" stopColor="#b9c1e3" />
        </linearGradient>
        <linearGradient id={`${gid}-visor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141a3a" />
          <stop offset="1" stopColor="#03050d" />
        </linearGradient>
        <radialGradient id={`${gid}-glow`}>
          <stop offset="0" stopColor={accent} stopOpacity=".55" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="r2d-bob">
        {!headOnly && (
          <>
            <ellipse cx="60" cy="152" rx="34" ry="6" fill={`url(#${gid}-glow)`} className="r2d-shadow" />
            {/* legs */}
            <rect x="45" y="118" width="11" height="24" rx="5" fill="#9aa6c8" />
            <rect x="64" y="118" width="11" height="24" rx="5" fill="#9aa6c8" />
            <rect x="41" y="139" width="18" height="8" rx="4" fill={`url(#${gid}-shell)`} />
            <rect x="61" y="139" width="18" height="8" rx="4" fill={`url(#${gid}-shell)`} />
            {id === 'data' && <rect x="38" y="80" width="44" height="40" rx="9" fill="#c8cfea" />}
            {/* body */}
            <ellipse cx="60" cy="100" rx="30" ry="31" fill={`url(#${gid}-shell)`} />
            <path d="M33 116 Q60 126 87 116" stroke={accent} strokeWidth="2" fill="none" opacity=".9" />
            <rect x="50" y="90" width="20" height="12" rx="4" fill={accent} className="r2d-chest" />
            {id === 'boss' && <rect x="58.5" y="104" width="3" height="12" rx="1.5" fill={accent} />}
            {/* arms */}
            <g className="r2d-arm r2d-arm-l" style={{ transformOrigin: '30px 86px' }}>
              <circle cx="30" cy="86" r="6.5" fill="#9aa6c8" />
              <rect x="24" y="86" width="11" height="30" rx="5.5" fill={`url(#${gid}-shell)`} />
              <circle cx="29.5" cy="119" r="6.5" fill={`url(#${gid}-shell)`} />
              {id === 'boss' && (
                <g transform="translate(20 114) rotate(-12)">
                  <rect width="20" height="14" rx="2" fill="#05070f" />
                  <rect x="2" y="2" width="16" height="10" rx="1.5" fill={accent} opacity=".9" />
                </g>
              )}
            </g>
            <g className="r2d-arm r2d-arm-r" style={{ transformOrigin: '90px 86px' }}>
              <circle cx="90" cy="86" r="6.5" fill="#9aa6c8" />
              <rect x="85" y="86" width="11" height="30" rx="5.5" fill={`url(#${gid}-shell)`} />
              <circle cx="90.5" cy="119" r="6.5" fill={`url(#${gid}-shell)`} />
              {id === 'design' && <rect x="89" y="121" width="3" height="16" rx="1.5" fill={accent} />}
            </g>
            {id === 'data' && (
              <g className="r2d-cube">
                <rect x="49" y="102" width="22" height="22" rx="3" fill={accent} opacity=".35" stroke={accent} strokeWidth="1.5" />
                <rect x="55" y="108" width="10" height="10" rx="1.5" fill={accent} />
              </g>
            )}
            <rect x="54" y="74" width="12" height="7" rx="2" fill="#9aa6c8" />
          </>
        )}

        {/* head */}
        <g className="r2d-head" style={{ transformOrigin: '60px 74px' }}>
          {id === 'code' && <path d="M21 50 A39 39 0 0 1 99 50" stroke="#9aa6c8" strokeWidth="5" fill="none" strokeLinecap="round" />}
          <circle cx="23" cy="50" r="8.5" fill="#9aa6c8" />
          <circle cx="23" cy="50" r="5" fill="none" stroke={accent} strokeWidth="1.6" />
          <circle cx="97" cy="50" r="8.5" fill="#9aa6c8" />
          <circle cx="97" cy="50" r="5" fill="none" stroke={accent} strokeWidth="1.6" />
          <rect x="25" y="24" width="70" height="52" rx="20" fill={`url(#${gid}-shell)`} />
          <rect x="32" y="33" width="56" height="34" rx="13" fill={`url(#${gid}-visor)`} />
          {happy ? (
            <g stroke={accent} strokeWidth="3.4" fill="none" strokeLinecap="round" className="r2d-eyes-glow">
              <path d="M42 53 Q48 44 54 53" />
              <path d="M66 53 Q72 44 78 53" />
            </g>
          ) : (
            <g className="r2d-eyes r2d-eyes-glow" style={{ transformOrigin: '60px 49px' }}>
              <ellipse cx="48" cy="49" rx="5.6" ry="7.2" fill={accent} />
              <ellipse cx="72" cy="49" rx="5.6" ry="7.2" fill={accent} />
              <circle cx="50" cy="46" r="1.6" fill="#fff" />
              <circle cx="74" cy="46" r="1.6" fill="#fff" />
            </g>
          )}
          <rect x="56" y="60" width="8" height="2" rx="1" fill={accent} className={talking ? 'r2d-talk' : ''} style={{ transformOrigin: '60px 61px' }} />
          {id === 'code' && <path d="M24 56 Q30 66 42 64" stroke="#9aa6c8" strokeWidth="1.6" fill="none" />}
          {id === 'boss' && <path d="M96 56 Q90 66 78 64" stroke="#9aa6c8" strokeWidth="1.6" fill="none" />}
          {id === 'brain' ? (
            <g>
              <path d="M44 25 A16 16 0 0 1 76 25 Z" fill="#c4b5fd" opacity=".35" stroke="#e9e3ff" strokeWidth="1" />
              <circle cx="60" cy="18" r="3.4" fill={accent} className="r2d-antenna" />
              <circle cx="53" cy="22" r="1.6" fill={accent} />
              <circle cx="67" cy="22" r="1.6" fill={accent} />
            </g>
          ) : id === 'design' ? (
            <g>
              <line x1="66" y1="24" x2="72" y2="12" stroke="#9aa6c8" strokeWidth="2" />
              <circle cx="72.5" cy="11" r="3.6" fill={accent} className="r2d-antenna" />
              <line x1="53" y1="24" x2="49" y2="15" stroke="#9aa6c8" strokeWidth="1.8" />
              <rect x="45.5" y="11.5" width="6" height="6" transform="rotate(45 48.5 14.5)" fill={accent} />
            </g>
          ) : (
            <g>
              <line x1="60" y1="24" x2="60" y2={id === 'boss' ? 8 : 12} stroke="#9aa6c8" strokeWidth="2" />
              <circle cx="60" cy={id === 'boss' ? 7 : 11} r="3.8" fill={accent} className="r2d-antenna" />
            </g>
          )}
        </g>
      </g>
    </svg>
  )
}
