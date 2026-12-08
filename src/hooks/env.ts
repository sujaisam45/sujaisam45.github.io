import { useEffect, useState } from 'react'

export type Mode = '3d' | '2d'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 3D on capable desktops/tablets; the 2D robot factory on phones, weak devices, reduced motion or no WebGL. */
export function initialMode(): Mode {
  try {
    const saved = localStorage.getItem('factory-mode')
    if (saved === '2d' || saved === '3d') return saved
  } catch {
    /* storage unavailable */
  }
  const nav = navigator as Navigator & { deviceMemory?: number }
  const small = window.matchMedia('(max-width: 767px)').matches
  const weak = (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2
  return !hasWebGL() || small || weak || prefersReducedMotion() ? '2d' : '3d'
}

export function saveMode(m: Mode) {
  try {
    localStorage.setItem('factory-mode', m)
  } catch {
    /* ignore */
  }
}

export function useCompact(bp = 900) {
  const [c, setC] = useState(() => window.innerWidth < bp)
  useEffect(() => {
    const on = () => setC(window.innerWidth < bp)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [bp])
  return c
}

export function useTypewriter(text: string, cps = 55) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) {
      setN(text.length)
      return
    }
    setN(0)
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setN(i)
      if (i >= text.length) window.clearInterval(id)
    }, 1000 / cps)
    return () => window.clearInterval(id)
  }, [text, cps])
  return { shown: text.slice(0, n), done: n >= text.length }
}
