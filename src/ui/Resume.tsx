import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PATENT,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILLS,
  type Project,
} from '../data/content'
import { ProjectGlyph } from './ProjectGlyph'

/** Recruiter fast-path: the whole portfolio as a calm, skimmable one-pager. */
export function Resume({ onClose, onOpenProject }: { onClose: () => void; onOpenProject: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-name"
      className="resume fixed inset-0 z-[35] overflow-y-auto outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mx-auto max-w-[1040px] px-[max(5vw,18px)] pb-20 pt-24">
        {/* header */}
        <header className="border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0">
              <h1 id="resume-name" className="font-display text-[clamp(36px,5vw,52px)] font-semibold leading-[1.05] tracking-[-0.02em] text-white">
                {PROFILE.name}
              </h1>
              <p className="mt-2 text-[18px] text-indigo-100/85">{PROFILE.titles.join(' · ')}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-indigo-100/65">
                <span>{PROFILE.location}</span>
                <span className="inline-flex items-center gap-2 text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {PROFILE.availability}
                </span>
              </p>
            </div>
            <button onClick={onClose} className="ghost-btn shrink-0">
              Back to the 3D factory
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {CONTACT.cvUrl && (
              <a href={CONTACT.cvUrl} download className="r-btn r-btn-primary">
                Download CV (PDF)
              </a>
            )}
            {CONTACT.email && (
              <a href={`mailto:${CONTACT.email}`} className="r-btn">
                {CONTACT.email}
              </a>
            )}
            {CONTACT.github && (
              <a href={CONTACT.github} target="_blank" rel="noreferrer" className="r-btn">
                GitHub · {CONTACT.githubHandle}
              </a>
            )}
            {CONTACT.linkedin && (
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="r-btn">
                LinkedIn
              </a>
            )}
          </div>
        </header>

        <div className="grid gap-x-12 gap-y-10 pt-10 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          {/* main column */}
          <div className="space-y-10">
            <Section title="Summary">
              <p className="text-[16.5px] leading-relaxed text-indigo-50/90">{PROFILE.summary}</p>
            </Section>

            <Section title="Experience">
              <ol className="space-y-7">
                {EXPERIENCE.map((e) => (
                  <li key={e.org}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="font-display text-[18px] font-semibold text-white">
                        {e.role} · <span className="text-indigo-100/80">{e.org}</span>
                      </h3>
                      <span className="whitespace-nowrap text-sm text-indigo-200/60">
                        {e.period} · {e.place}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-indigo-50/80">
                          <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-indigo-300/70" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title="Selected projects">
              <ul className="grid gap-3">
                {PROJECTS.map((p) => (
                  <li key={p.id}>
                    <button
                      onClick={() => onOpenProject(p)}
                      className="r-project group flex w-full gap-4 rounded-2xl p-4 text-left"
                      style={{ ['--accent' as string]: p.accent }}
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[.04] ring-1 ring-white/10">
                        <ProjectGlyph glyph={p.glyph} color={p.accent} size={26} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-display text-[17px] font-semibold text-white">{p.title}</span>
                          <span className="text-indigo-200/40 transition group-hover:translate-x-1 group-hover:text-white" aria-hidden>
                            →
                          </span>
                        </span>
                        <span className="mt-1 block text-[14.5px] text-indigo-100/70">{p.tagline}</span>
                        <span className="mt-2 block font-mono text-[12px] text-indigo-200/55">{p.stack.join(' · ')}</span>
                        {(p.badges?.length || p.results.length > 0) && (
                          <span className="mt-2 block text-[13.5px]" style={{ color: p.accent }}>
                            {[...(p.badges ?? []), ...p.results].slice(0, 2).join('  ·  ')}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Patent & publications">
              <div className="rounded-2xl bg-white/[.035] p-4 ring-1 ring-white/[.08]">
                <p className="font-display font-semibold text-white">{PATENT.title}</p>
                <p className="mt-1 text-sm text-amber-200/80">{PATENT.detail}</p>
              </div>
              <ul className="mt-4 space-y-3">
                {PUBLICATIONS.map((p) => (
                  <li key={p.title} className="text-[15px] leading-relaxed">
                    <span className="text-white">{p.title}</span>
                    <span className="block text-sm text-indigo-200/60">
                      {p.venue}, {p.year}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          {/* side column */}
          <aside className="space-y-10">
            <Section title="Education">
              <ol className="space-y-5">
                {EDUCATION.map((e) => (
                  <li key={e.degree}>
                    <p className="font-display font-semibold leading-snug text-white">{e.degree}</p>
                    <p className="mt-0.5 text-sm text-indigo-100/70">{e.school}</p>
                    <p className="text-sm text-indigo-200/55">
                      {e.period} · {e.place}
                      {e.note && ` · ${e.note}`}
                    </p>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title="Skills">
              <div className="space-y-4">
                {SKILLS.map((g) => (
                  <div key={g.group}>
                    <p className="mb-1.5 text-sm font-medium text-indigo-100/85">{g.group}</p>
                    <p className="text-[14px] leading-relaxed text-indigo-100/60">{g.items.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Languages">
              <ul className="space-y-1 text-[15px] text-indigo-50/80">
                {LANGUAGES.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Section>
          </aside>
        </div>

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-indigo-200/55">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <button onClick={onClose} className="text-indigo-100/80 underline-offset-4 hover:text-white hover:underline">
            Explore the interactive AI Factory →
          </button>
        </footer>
      </div>
    </motion.div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[.14em] text-indigo-200/60">{title}</h2>
      {children}
    </section>
  )
}
