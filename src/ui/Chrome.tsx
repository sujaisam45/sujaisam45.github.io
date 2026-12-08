import { motion } from 'framer-motion'
import { PROFILE, ROBOTS, type RobotId } from '../data/content'
import type { Mode } from '../hooks/env'
import { Robot2D } from './Robot2D'

/* ───────── HERO ───────── */
export function Hero({ onEnter, onResume }: { onEnter: () => void; onResume: () => void }) {
  return (
    <motion.section
      key="hero"
      className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-end"
      exit={{ opacity: 0, y: -30, transition: { duration: 0.6 } }}
      aria-labelledby="hero-title"
    >
      <div className="hero-scrim" aria-hidden />
      <div className="pointer-events-auto relative mx-auto w-full max-w-[1240px] px-[max(5vw,20px)] pb-[clamp(40px,9vh,110px)]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-white/[.05] px-3.5 py-1.5 text-[13px] text-indigo-100/80 ring-1 ring-white/10 backdrop-blur"
        >
          <span className="status-dot" /> 5 robots online · factory running
        </motion.p>
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="hero-title max-w-[14ch] font-display font-semibold text-white"
        >
          {PROFILE.headline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-indigo-100/80 sm:text-[19px]"
        >
          {PROFILE.sub}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }} className="mt-8 flex flex-wrap items-center gap-4">
          <button onClick={onEnter} className="enter-btn">
            <span>ENTER THE FACTORY</span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path d="M3 9h11M10 4l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button onClick={onResume} className="ghost-btn">
            View résumé
          </button>
        </motion.div>
      </div>
    </motion.section>
  )
}

/* ───────── TOP BAR ───────── */
export function TopBar({
  entered,
  mode,
  onMode,
  onContact,
  onResume,
  onHome,
}: {
  onResume: () => void
  entered: boolean
  mode: Mode
  onMode: () => void
  onContact: () => void
  onHome: () => void
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-[max(3vw,14px)] py-4">
      <button onClick={onHome} className="flex items-center gap-3 rounded-xl text-left" aria-label="Sujai Samraj, back to the factory floor">
        <span className="logo-mark" aria-hidden>
          <span />
        </span>
        <span className="leading-tight">
          <span className="block font-display text-[15px] font-semibold tracking-wide text-white">{PROFILE.name}</span>
          <span className="hidden font-mono text-[11px] text-indigo-200/60 sm:block">AI Factory · portfolio</span>
        </span>
      </button>
      <nav className="flex items-center gap-2" aria-label="Site">
        <button onClick={onResume} className="ghost-btn">
          Résumé
        </button>
        <button onClick={onMode} className="ghost-btn hidden sm:block" aria-label={`Switch to ${mode === '3d' ? '2D' : '3D'} view`}>
          {mode === '3d' ? '2D view' : '3D view'}
        </button>
        {entered && (
          <button onClick={onContact} className="ghost-btn ghost-btn-accent">
            Contact
          </button>
        )}
      </nav>
    </header>
  )
}

/* ───────── ROBOT DOCK (navigation) ───────── */
export function Dock({
  active,
  hovered,
  onHover,
  onSelect,
  shifted,
}: {
  shifted: boolean
  active: RobotId | null
  hovered: RobotId | null
  onHover: (id: RobotId | null) => void
  onSelect: (id: RobotId) => void
}) {
  return (
    <div className={`pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-3 transition-[padding] duration-500 ${shifted ? 'lg:pr-[560px]' : ''}`}>
    <motion.nav
      aria-label="Robot team"
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 120, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 26, delay: 0.5 }}
      className="dock pointer-events-auto"
    >
      <ul className="flex gap-1 p-1.5">
        {ROBOTS.map((r) => {
          const on = active === r.id
          return (
            <li key={r.id}>
              <button
                onClick={() => onSelect(r.id)}
                onMouseEnter={() => onHover(r.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(r.id)}
                onBlur={() => onHover(null)}
                aria-current={on ? 'page' : undefined}
                className={`dock-btn ${on ? 'is-on' : ''}`}
                style={{ ['--accent' as string]: r.accent }}
              >
                <Robot2D id={r.id} accent={r.accent} headOnly size={34} happy={hovered === r.id} />
                <span className={`hidden text-left leading-tight ${shifted ? '2xl:block' : 'lg:block'}`}>
                  <span className="block font-mono text-[11px]" style={{ color: r.accent }}>
                    {r.name}
                  </span>
                  <span className="block text-[13px] font-medium text-white">{r.section}</span>
                </span>
                <span className="sr-only">
                  {r.name}: {r.section}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </motion.nav>
    </div>
  )
}

export function Loader() {
  return (
    <div className="fixed inset-0 grid place-items-center bg-lab-950">
      <div className="flex flex-col items-center gap-4">
        <Robot2D id="boss" accent="#ffc861" size={90} action="wave" />
        <p className="font-mono text-sm text-indigo-200/70">Powering up the factory…</p>
      </div>
    </div>
  )
}
