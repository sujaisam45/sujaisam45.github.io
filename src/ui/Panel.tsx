import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { robotById, type Project, type RobotId } from '../data/content'
import { useTypewriter } from '../hooks/env'
import { Robot2D } from './Robot2D'
import { AboutSection, AISection, ContactSection, DataSection, DesignSection, ProjectsSection } from './Sections'

const CONTACT_INTRO =
  "Every great build starts with a conversation. Whether it's an internship, a product idea or a research collaboration, Sujai is listening."

export function Panel({
  view,
  compact,
  onClose,
  onOpenProject,
  onContact,
}: {
  view: RobotId | 'contact'
  compact: boolean
  onClose: () => void
  onOpenProject: (p: Project) => void
  onContact: () => void
}) {
  const robot = robotById(view === 'contact' ? 'boss' : view)
  const intro = view === 'contact' ? CONTACT_INTRO : robot.intro
  const { shown, done } = useTypewriter(intro)
  const closeRef = useRef<HTMLButtonElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    bodyRef.current?.scrollTo({ top: 0 })
  }, [view])

  const title = view === 'contact' ? 'Contact' : robot.section

  return (
    <motion.aside
      key="panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="panel-title"
      initial={compact ? { y: '100%' } : { x: '105%' }}
      animate={compact ? { y: 0 } : { x: 0 }}
      exit={compact ? { y: '100%' } : { x: '105%' }}
      transition={{ type: 'spring', stiffness: 220, damping: 30 }}
      className={
        compact
          ? 'panel fixed inset-x-0 bottom-0 z-30 flex max-h-[82vh] flex-col rounded-t-3xl'
          : 'panel fixed bottom-4 right-4 top-[76px] z-30 flex w-[min(520px,calc(100vw-2rem))] flex-col rounded-3xl'
      }
      style={{ ['--accent' as string]: robot.accent }}
    >
      <header className="flex items-center gap-3 border-b border-white/[.07] px-5 py-4">
        <div className="relative">
          <Robot2D id={robot.id} accent={robot.accent} headOnly size={46} talking={!done} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[12px] tracking-wider" style={{ color: robot.accent }}>
            {robot.name} · {robot.role}
          </p>
          <h2 id="panel-title" className="font-display text-[22px] font-semibold leading-tight text-white">
            {title}
          </h2>
        </div>
        <button ref={closeRef} onClick={onClose} className="icon-btn" aria-label="Close panel and return to the factory floor">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </header>
      <div ref={bodyRef} className="panel-scroll flex-1 overflow-y-auto px-5 pb-8 pt-5">
        <div className="speech-panel" aria-live="polite">
          <span className="sr-only">{intro}</span>
          <span aria-hidden>
            {shown}
            {!done && <span className="caret" />}
          </span>
        </div>
        {view === 'code' && <ProjectsSection onOpen={onOpenProject} />}
        {view === 'brain' && <AISection />}
        {view === 'design' && <DesignSection />}
        {view === 'data' && <DataSection />}
        {view === 'boss' && <AboutSection onContact={onContact} />}
        {view === 'contact' && <ContactSection />}
      </div>
    </motion.aside>
  )
}
