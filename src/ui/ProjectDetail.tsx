import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { CONTACT, PROJECTS, robotById, type Project } from '../data/content'
import { ProjectGlyph } from './ProjectGlyph'
import { Robot2D } from './Robot2D'
import { Chip } from './Sections'

export function ProjectDetail({ project: p, onClose, onNav }: { project: Project; onClose: () => void; onNav: (p: Project) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => closeRef.current?.focus({ preventScroll: true }), [p.id])
  const idx = PROJECTS.findIndex((x) => x.id === p.id)
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  const code = robotById('code')

  return (
    <motion.div
      className="fixed inset-0 z-40 grid place-items-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button className="absolute inset-0 bg-[#02030a]/70 backdrop-blur-sm" onClick={onClose} aria-label="Close project" tabIndex={-1} />
      <motion.article
        layoutId={`project-${p.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="workspace relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
        style={{ ['--accent' as string]: p.accent }}
      >
        <div className="workspace-grid" aria-hidden />
        <header className="relative flex items-start gap-4 border-b border-white/[.08] p-5 sm:p-7">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/[.05] ring-1 ring-white/10">
            <ProjectGlyph glyph={p.glyph} color={p.accent} size={42} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[12px] tracking-wider" style={{ color: p.accent }}>
              Project workspace · {String(idx + 1).padStart(2, '0')}/{String(PROJECTS.length).padStart(2, '0')}
            </p>
            <h2 id="project-title" className="mt-1 font-display text-[28px] font-semibold leading-[1.08] text-white sm:text-[36px] [text-wrap:balance]">
              {p.title}
            </h2>
            <p className="mt-2 text-indigo-100/75">{p.tagline}</p>
          </div>
          <button ref={closeRef} onClick={onClose} className="icon-btn" aria-label="Close project workspace">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="relative grid flex-1 gap-6 overflow-y-auto p-5 sm:p-7 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <h3 className="ws-label">Overview</h3>
            <p className="text-[16px] leading-relaxed text-indigo-50/90">{p.description}</p>
            {p.badges && p.badges.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {p.badges.map((b) => (
                  <span key={b} className="rounded-full px-3 py-1.5 text-[13px] font-medium text-white" style={{ background: `${p.accent}26`, boxShadow: `inset 0 0 0 1px ${p.accent}70` }}>
                    {b}
                  </span>
                ))}
              </div>
            )}
            {p.results.length > 0 && (
              <>
                <h3 className="ws-label mt-7">Results</h3>
                <ul className="space-y-2">
                  {p.results.map((r) => (
                    <li key={r} className="flex gap-3 text-indigo-50/90">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.accent }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </motion.section>

          <motion.aside initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="space-y-6">
            <div>
              <h3 className="ws-label">Technology</h3>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Chip key={s} color={p.accent} big>
                    {s}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <h3 className="ws-label">Links</h3>
              <div className="grid gap-2">
                {p.github ? (
                  <a className="ws-link" href={p.github} target="_blank" rel="noreferrer">
                    Source on GitHub <span aria-hidden>↗</span>
                  </a>
                ) : CONTACT.github ? (
                  <a className="ws-link" href={CONTACT.github} target="_blank" rel="noreferrer">
                    More on GitHub · {CONTACT.githubHandle} <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <a className="ws-link" href={`mailto:${CONTACT.email}`}>
                    Ask me about this project <span aria-hidden>↗</span>
                  </a>
                )}
                {p.demo && (
                  <a className="ws-link" href={p.demo} target="_blank" rel="noreferrer">
                    Live demo <span aria-hidden>↗</span>
                  </a>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/[.03] p-3 ring-1 ring-white/[.06]">
              <Robot2D id="code" accent={code.accent} headOnly size={38} />
              <p className="text-sm text-indigo-100/70">Assembled and signed off by CODEBOT.</p>
            </div>
          </motion.aside>
        </div>

        <footer className="relative flex items-center justify-between gap-2 border-t border-white/[.08] px-5 py-3 sm:px-7">
          <button className="ws-nav" onClick={() => onNav(prev)}>
            ← <span className="truncate">{prev.title}</span>
          </button>
          <button className="ws-nav justify-end text-right" onClick={() => onNav(next)}>
            <span className="truncate">{next.title}</span> →
          </button>
        </footer>
      </motion.article>
    </motion.div>
  )
}
