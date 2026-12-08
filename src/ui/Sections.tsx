import { motion } from 'framer-motion'
import {
  AI_SKILLS,
  AMBITION,
  CONTACT,
  CREATIVE,
  DATA_SCIENCE,
  EDUCATION,
  HIGHLIGHTS,
  JOURNEY,
  PROFILE,
  PROJECTS,
  robotById,
  type Project,
} from '../data/content'
import { ProjectGlyph } from './ProjectGlyph'
import { Robot2D } from './Robot2D'

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.07, duration: 0.45, ease: [0.2, 0.8, 0.2, 1] } }),
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 mt-8 font-display text-[13px] font-medium uppercase tracking-[.14em] text-indigo-200/70">{children}</h3>
}

/* ───────── CODEBOT: projects ───────── */
export function ProjectsSection({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div>
      <H3>Assembly line · {PROJECTS.length} builds</H3>
      <ul className="grid gap-3">
        {PROJECTS.map((p, i) => (
          <motion.li key={p.id} variants={rise} initial="hidden" animate="show" custom={i}>
            <motion.button
              layoutId={`project-${p.id}`}
              onClick={() => onOpen(p)}
              className="holo-card group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl p-4 text-left"
              style={{ ['--accent' as string]: p.accent }}
            >
              <span className="assemble-scan" style={{ animationDelay: `${0.2 + i * 0.12}s` }} />
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-white/[.04] ring-1 ring-white/10">
                <ProjectGlyph glyph={p.glyph} color={p.accent} size={34} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[17px] font-semibold leading-tight text-white">{p.title}</span>
                <span className="mt-1 block text-sm text-indigo-100/65">{p.tagline}</span>
              </span>
              <span className="text-xl text-indigo-200/50 transition group-hover:translate-x-1 group-hover:text-white" aria-hidden>
                →
              </span>
            </motion.button>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

/* ───────── BRAINBOT: AI skills ───────── */
export function AISection() {
  const accent = robotById('brain').accent
  return (
    <div>
      {AI_SKILLS.map((g, gi) => (
        <motion.section key={g.group} variants={rise} initial="hidden" animate="show" custom={gi}>
          <H3>{g.group}</H3>
          <ul className="relative space-y-2 pl-6">
            <span className="absolute bottom-3 left-[7px] top-3 w-px" style={{ background: `linear-gradient(${accent}, transparent)` }} />
            {g.items.map((it) => (
              <li key={it} className="relative rounded-xl bg-white/[.035] px-4 py-3 text-[15px] text-indigo-50 ring-1 ring-white/[.07]">
                <span className="node-dot absolute -left-[22px] top-1/2 -translate-y-1/2" style={{ ['--accent' as string]: accent }} />
                {it}
              </li>
            ))}
          </ul>
        </motion.section>
      ))}
    </div>
  )
}

/* ───────── DESIGNBOT: creative work ───────── */
export function DesignSection() {
  const accent = robotById('design').accent
  return (
    <div>
      <H3>Interfaces & interactive experiences</H3>
      <div className="grid gap-3 sm:grid-cols-2">
        {CREATIVE.map((c, i) => (
          <motion.article
            key={c.title}
            variants={rise}
            initial="hidden"
            animate="show"
            custom={i}
            className="holo-card rounded-2xl p-4"
            style={{ ['--accent' as string]: accent }}
          >
            <div className="mb-3 flex gap-1.5" aria-hidden>
              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            </div>
            <h4 className="font-display text-[17px] font-semibold text-white">{c.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-indigo-100/70">{c.text}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.tags.map((t) => (
                <Chip key={t} color={accent}>
                  {t}
                </Chip>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

/* ───────── DATABOT: data science ───────── */
export function DataSection() {
  const accent = robotById('data').accent
  return (
    <div>
      <motion.p variants={rise} initial="hidden" animate="show" custom={0} className="mt-6 text-[15px] leading-relaxed text-indigo-50/85">
        {DATA_SCIENCE.foundation}
      </motion.p>
      <H3>From the data floor</H3>
      <ul className="grid gap-3">
        {DATA_SCIENCE.work.map((w, i) => (
          <motion.li
            key={w.title}
            variants={rise}
            initial="hidden"
            animate="show"
            custom={i + 1}
            className="holo-card flex gap-4 rounded-2xl p-4"
            style={{ ['--accent' as string]: accent }}
          >
            <span className="data-cube mt-1" aria-hidden style={{ ['--accent' as string]: accent }} />
            <span>
              <span className="block font-display font-semibold text-white">{w.title}</span>
              <span className="mt-1 block text-sm text-indigo-100/70">{w.text}</span>
            </span>
          </motion.li>
        ))}
      </ul>
      <H3>Strengths</H3>
      <div className="flex flex-wrap gap-2">
        {DATA_SCIENCE.strengths.map((s) => (
          <Chip key={s} color={accent} big>
            {s}
          </Chip>
        ))}
      </div>
    </div>
  )
}

/* ───────── BOSSBOT: about ───────── */
export function AboutSection({ onContact }: { onContact: () => void }) {
  const accent = robotById('boss').accent
  return (
    <div>
      <motion.div
        variants={rise}
        initial="hidden"
        animate="show"
        custom={0}
        className="holo-card relative mt-6 overflow-hidden rounded-3xl p-5"
        style={{ ['--accent' as string]: accent }}
      >
        <div className="profile-rings" aria-hidden />
        <div className="relative flex items-center gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-400/30 to-cyan-300/10 font-display text-2xl font-semibold text-white ring-1 ring-white/20">
            SS
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-semibold leading-tight text-white">{PROFILE.name}</h3>
            <p className="mt-1 text-sm text-indigo-100/75">{PROFILE.titles.join('  ·  ')}</p>
          </div>
        </div>
        <p className="relative mt-4 text-[15px] leading-relaxed text-indigo-50/85">{AMBITION}</p>
      </motion.div>

      <H3>Education</H3>
      <ol className="space-y-2.5">
        {EDUCATION.map((e, i) => (
          <motion.li
            key={e.degree}
            variants={rise}
            initial="hidden"
            animate="show"
            custom={i + 1}
            className="rounded-2xl bg-white/[.035] p-4 ring-1 ring-white/[.07]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-display font-semibold text-white">{e.degree}</span>
              <span className="whitespace-nowrap font-mono text-xs text-indigo-200/60">{e.period}</span>
            </div>
            <div className="mt-1 text-sm text-indigo-100/70">
              {e.school}, {e.place}
              {e.note && <span style={{ color: accent }}> · {e.note}</span>}
            </div>
          </motion.li>
        ))}
      </ol>

      <H3>International journey</H3>
      <ol className="journey relative" style={{ ['--accent' as string]: accent }}>
        {JOURNEY.map((j, i) => (
          <motion.li key={j.country} variants={rise} initial="hidden" animate="show" custom={i + 4} className="relative pb-4 pl-9">
            <span className="journey-node" />
            <span className="block font-display font-semibold text-white">{j.country}</span>
            <span className="block text-sm text-indigo-100/70">{j.label}</span>
          </motion.li>
        ))}
      </ol>

      <H3>Highlights</H3>
      <ul className="space-y-2">
        {HIGHLIGHTS.map((h) => (
          <li key={h} className="flex gap-3 text-[15px] text-indigo-50/85">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
            {h}
          </li>
        ))}
      </ul>

      <button onClick={onContact} className="cta-btn mt-8 w-full" style={{ ['--accent' as string]: accent }}>
        Join the next mission →
      </button>
    </div>
  )
}

/* ───────── BOSSBOT: contact ───────── */
export function ContactSection() {
  const accent = robotById('boss').accent
  const links = [
    CONTACT.email && { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    CONTACT.linkedin && { label: 'LinkedIn', value: CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: CONTACT.linkedin },
    CONTACT.github && { label: 'GitHub', value: `github.com/${CONTACT.githubHandle}`, href: CONTACT.github },
    CONTACT.cvUrl && { label: 'CV', value: 'Download my CV (PDF)', href: CONTACT.cvUrl, download: true },
  ].filter(Boolean) as { label: string; value: string; href: string; download?: boolean }[]
  return (
    <div>
      <motion.h3
        variants={rise}
        initial="hidden"
        animate="show"
        custom={0}
        className="mt-6 font-display text-[30px] font-semibold leading-[1.08] text-white [text-wrap:balance]"
      >
        Ready to build something intelligent together?
      </motion.h3>
      <p className="mt-3 text-[15px] text-indigo-100/75">
        The crew is ready for its next mission. Open a channel below.
      </p>
      <ul className="mt-6 grid gap-3">
        {links.map((l, i) => (
          <motion.li key={l.label} variants={rise} initial="hidden" animate="show" custom={i + 1}>
            <a
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              download={l.download || undefined}
              className="holo-card group flex items-center justify-between gap-4 rounded-2xl p-4"
              style={{ ['--accent' as string]: accent }}
            >
              <span className="min-w-0">
                <span className="block font-mono text-xs uppercase tracking-wider text-indigo-200/60">{l.label}</span>
                <span className="block truncate font-display text-[17px] font-semibold text-white">{l.value}</span>
              </span>
              <span className="text-indigo-200/60 transition group-hover:translate-x-1 group-hover:text-white" aria-hidden>
                ↗
              </span>
            </a>
          </motion.li>
        ))}
      </ul>
      <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/[.03] p-3 ring-1 ring-white/[.06]">
        <Robot2D id="boss" accent={accent} headOnly size={40} />
        <p className="text-sm text-indigo-100/70">BOSSBOT will make sure your message reaches Sujai.</p>
      </div>
    </div>
  )
}

export function Chip({ children, color, big }: { children: React.ReactNode; color: string; big?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-mono ${big ? 'px-3 py-1.5 text-[13px]' : 'px-2.5 py-1 text-[12px]'} text-white/90`}
      style={{ background: `${color}1f`, boxShadow: `inset 0 0 0 1px ${color}55` }}
    >
      {children}
    </span>
  )
}
