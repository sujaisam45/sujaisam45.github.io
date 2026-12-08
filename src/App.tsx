import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup } from 'framer-motion'
import { PROJECTS, ROBOTS, robotById, type Project, type RobotId } from './data/content'
import { initialMode, saveMode, useCompact, type Mode } from './hooks/env'
import { Dock, Hero, Loader, TopBar } from './ui/Chrome'
import { Panel } from './ui/Panel'
import { ProjectDetail } from './ui/ProjectDetail'
import { Resume } from './ui/Resume'
import { Scene2D } from './ui/Scene2D'

const Factory = lazy(() => import('./three/Factory'))

type View = 'hero' | 'overview' | RobotId | 'contact' | 'resume'

const hashToView = (h: string): View | null => {
  const key = h.replace(/^#/, '')
  if (key === 'contact') return 'contact'
  if (key === 'resume') return 'resume'
  return ROBOTS.find((r) => r.hash === key)?.id ?? null
}
const viewToHash = (v: View) =>
  v === 'contact' || v === 'resume' ? v : v === 'hero' || v === 'overview' ? '' : robotById(v).hash

export default function App() {
  const [mode, setMode] = useState<Mode>(initialMode)
  const [view, setView] = useState<View>(() => (hashToView(location.hash) ? (hashToView(location.hash) as View) : 'hero'))
  const [hovered, setHovered] = useState<RobotId | null>(null)
  const [project, setProject] = useState<Project | null>(null)
  const [chatter, setChatter] = useState<{ id: RobotId; text: string } | null>(null)
  const compact = useCompact()
  const entered = view !== 'hero'
  const resumeOpen = view === 'resume'
  const panelOpen = view !== 'hero' && view !== 'overview' && !resumeOpen
  const activeRobot: RobotId | null = view === 'contact' ? 'boss' : panelOpen ? (view as RobotId) : null

  const go = useCallback((v: View) => {
    setView(v)
    setProject(null)
    try {
      const h = viewToHash(v)
      history.replaceState(null, '', h ? `#${h}` : location.pathname + location.search)
    } catch {
      /* sandboxed */
    }
  }, [])

  // hash navigation (shareable links like #projects)
  useEffect(() => {
    const on = () => {
      const v = hashToView(location.hash)
      if (v) setView(v)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  // BOSSBOT welcomes visitors, then the crew chats occasionally while idle
  useEffect(() => {
    if (view !== 'overview') {
      setChatter(null)
      return
    }
    setChatter({ id: 'boss', text: 'Welcome in! Click any of us to explore.' })
    let i = 0
    const order: RobotId[] = ['code', 'data', 'brain', 'design', 'boss']
    const id = window.setInterval(() => {
      const r = robotById(order[i++ % order.length])
      setChatter({ id: r.id, text: r.hover })
      window.setTimeout(() => setChatter((c) => (c?.id === r.id ? null : c)), 3200)
    }, 6500)
    const first = window.setTimeout(() => setChatter((c) => (c?.id === 'boss' ? null : c)), 5000)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(first)
    }
  }, [view])

  // Escape closes the innermost layer
  const projectRef = useRef(project)
  projectRef.current = project
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (projectRef.current) setProject(null)
      else if (view !== 'hero' && view !== 'overview') go('overview')
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [view, go])

  const bubbleFor = useCallback(
    (id: RobotId) => {
      if (hovered === id && activeRobot !== id) return robotById(id).hover
      if (!hovered && chatter?.id === id && view === 'overview') return chatter.text
      return null
    },
    [hovered, chatter, activeRobot, view],
  )

  const toggleMode = () => {
    const m = mode === '3d' ? '2d' : '3d'
    setMode(m)
    saveMode(m)
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-lab-950 text-white">
      <a href="#main-panel" className="skip-link" onClick={(e) => { e.preventDefault(); go(entered ? 'code' : 'overview') }}>
        Skip to the portfolio
      </a>

      {mode === '3d' ? (
        <Suspense fallback={<Loader />}>
          <div className="fixed inset-0">
            <Factory
              view={resumeOpen ? 'overview' : view}
              paused={resumeOpen}
              hovered={hovered}
              setHovered={setHovered}
              onSelect={(id) => entered && go(id)}
              bubbleFor={bubbleFor}
              compact={compact}
            />
          </div>
        </Suspense>
      ) : (
        <Scene2D hovered={hovered} active={activeRobot} onHover={setHovered} onSelect={(id) => go(id)} interactive={entered && !resumeOpen} />
      )}

      <TopBar entered={entered} mode={mode} onMode={toggleMode} onContact={() => go('contact')} onResume={() => go('resume')} onHome={() => go(entered ? 'overview' : 'hero')} />

      <AnimatePresence>{!entered && <Hero onEnter={() => go('overview')} onResume={() => go('resume')} />}</AnimatePresence>

      <AnimatePresence>
        {entered && !resumeOpen && mode === '3d' && !(compact && panelOpen) && (
          <Dock shifted={panelOpen} active={activeRobot} hovered={hovered} onHover={setHovered} onSelect={(id) => go(id)} />
        )}
      </AnimatePresence>

      {entered && view === 'overview' && mode === '3d' && (
        <p className="pointer-events-none fixed left-1/2 top-[84px] z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/[.04] px-4 py-1.5 text-[13px] text-indigo-100/70 ring-1 ring-white/10 backdrop-blur">
          Click a robot to meet the team
        </p>
      )}

      <LayoutGroup>
        <main id="main-panel">
          <AnimatePresence mode="wait">
            {panelOpen && (
              <Panel
                key={view}
                view={view as RobotId | 'contact'}
                compact={compact}
                onClose={() => go('overview')}
                onOpenProject={setProject}
                onContact={() => go('contact')}
              />
            )}
          </AnimatePresence>
        </main>
        <AnimatePresence>{resumeOpen && <Resume onClose={() => go('overview')} onOpenProject={setProject} />}</AnimatePresence>
        <AnimatePresence>
          {project && <ProjectDetail key={project.id} project={project} onClose={() => setProject(null)} onNav={(p) => setProject(PROJECTS.find((x) => x.id === p.id)!)} />}
        </AnimatePresence>
      </LayoutGroup>
    </div>
  )
}
