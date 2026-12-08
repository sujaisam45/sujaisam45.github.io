import { ROBOTS, type RobotId } from '../data/content'
import { Robot2D, type Action2D } from './Robot2D'

const ACTION: Record<RobotId, Action2D> = { code: 'type', brain: 'think', design: 'build', data: 'carry', boss: 'wave' }

/** Lightweight 2D factory for phones, low-power devices and reduced motion. */
export function Scene2D({
  hovered,
  active,
  onHover,
  onSelect,
  interactive,
}: {
  hovered: RobotId | null
  active: RobotId | null
  onHover: (id: RobotId | null) => void
  onSelect: (id: RobotId) => void
  interactive: boolean
}) {
  const order: RobotId[] = ['code', 'brain', 'boss', 'design', 'data']
  return (
    <div className="lab2d fixed inset-0 overflow-y-auto" aria-hidden={!interactive}>
      <div className="lab2d-floor" aria-hidden />
      <div className="lab2d-glow" aria-hidden />
      <div className={`relative mx-auto grid min-h-full max-w-[1180px] ${interactive ? 'content-center' : 'content-start'} grid-cols-2 gap-x-2 gap-y-4 px-4 pb-16 pt-24 sm:grid-cols-3 lg:grid-cols-5 ${interactive ? '' : 'opacity-50'}`}>
        {order.map((id) => {
          const r = ROBOTS.find((x) => x.id === id)!
          const h = hovered === id
          return (
            <button
              key={id}
              tabIndex={interactive ? 0 : -1}
              onClick={() => onSelect(id)}
              onMouseEnter={() => onHover(id)}
              onMouseLeave={() => onHover(null)}
              className={`station2d ${active === id ? 'is-on' : ''} ${id === 'boss' ? 'col-span-2 sm:col-span-1' : ''}`}
              style={{ ['--accent' as string]: r.accent }}
            >
              <span className={`bubble2d ${h ? 'is-on' : ''}`} aria-hidden>
                {r.hover}
              </span>
              <span className="relative block">
                <StationProp id={id} accent={r.accent} />
                <Robot2D id={id} accent={r.accent} action={ACTION[id]} happy={h} size={id === 'boss' ? 118 : 104} className="relative" />
              </span>
              <span className="pad2d" aria-hidden />
              <span className="mt-2 block font-mono text-[12px] tracking-wider" style={{ color: r.accent }}>
                {r.name}
              </span>
              <span className="block font-display text-[17px] font-semibold text-white">{r.section}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function StationProp({ id, accent }: { id: RobotId; accent: string }) {
  if (id === 'code')
    return (
      <svg className="prop2d" viewBox="0 0 140 90" aria-hidden>
        <rect x="8" y="6" width="56" height="38" rx="4" fill="rgba(4,10,30,.85)" stroke={accent} />
        <rect x="76" y="6" width="56" height="38" rx="4" fill="rgba(4,10,30,.85)" stroke={accent} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} className="codeline" x={14} y={13 + i * 7} width={20 + ((i * 13) % 26)} height="3" rx="1.5" fill={accent} style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} className="codeline" x={82} y={13 + i * 7} width={16 + ((i * 17) % 30)} height="3" rx="1.5" fill="#d8e4ff" style={{ animationDelay: `${0.6 + i * 0.3}s` }} />
        ))}
      </svg>
    )
  if (id === 'brain')
    return (
      <svg className="prop2d spin2d" viewBox="0 0 140 90" aria-hidden>
        {[[20, 20], [20, 45], [20, 70], [70, 12], [70, 35], [70, 58], [70, 80], [120, 30], [120, 60]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill={accent} className="node2d" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
        <g stroke={accent} strokeOpacity=".3">
          {[20, 45, 70].flatMap((y1) => [12, 35, 58, 80].map((y2) => <line key={`${y1}-${y2}`} x1="20" y1={y1} x2="70" y2={y2} />))}
          {[12, 35, 58, 80].flatMap((y1) => [30, 60].map((y2) => <line key={`b${y1}-${y2}`} x1="70" y1={y1} x2="120" y2={y2} />))}
        </g>
      </svg>
    )
  if (id === 'design')
    return (
      <svg className="prop2d" viewBox="0 0 140 90" aria-hidden>
        <rect x="30" y="4" width="80" height="62" rx="6" fill="rgba(30,20,70,.5)" stroke={accent} />
        <rect className="ui2d" x="36" y="10" width="68" height="8" rx="3" fill={accent} />
        <rect className="ui2d" x="36" y="22" width="68" height="18" rx="3" fill="#38e1ff" opacity=".7" style={{ animationDelay: '.5s' }} />
        <rect className="ui2d" x="36" y="44" width="32" height="16" rx="3" fill={accent} opacity=".7" style={{ animationDelay: '1s' }} />
        <rect className="ui2d" x="72" y="44" width="32" height="16" rx="3" fill="#a78bfa" style={{ animationDelay: '1.5s' }} />
      </svg>
    )
  if (id === 'data')
    return (
      <svg className="prop2d" viewBox="0 0 140 90" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} className="bar2d" x={28 + i * 18} y={20} width="12" height="50" rx="2" fill={i % 2 ? accent : '#38e1ff'} opacity=".75" style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      </svg>
    )
  return (
    <svg className="prop2d spin2d" viewBox="0 0 140 90" aria-hidden>
      <circle cx="70" cy="40" r="30" fill="rgba(11,22,64,.6)" stroke="#6b8cff" strokeOpacity=".5" />
      <ellipse cx="70" cy="40" rx="30" ry="11" fill="none" stroke="#6b8cff" strokeOpacity=".35" />
      <ellipse cx="70" cy="40" rx="12" ry="30" fill="none" stroke="#6b8cff" strokeOpacity=".35" />
      <path d="M60 36 Q72 22 86 30 Q80 46 92 48" stroke={accent} fill="none" strokeWidth="1.6" />
      {[[60, 36], [86, 30], [92, 48]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.8" fill={accent} />
      ))}
    </svg>
  )
}
