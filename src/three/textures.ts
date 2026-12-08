import * as THREE from 'three'

/** Soft round sprite for particles and glow discs. */
export function makeGlowTexture(size = 128) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,.55)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const CODE = [
  'from ultralytics import YOLO',
  "model = YOLO('yolov8n.pt')",
  'for frame in stream:',
  '    boxes = model(frame).boxes',
  '    bins.sort(boxes.cls)',
  '',
  'backbone = densenet121(weights)',
  'cam = GradCAM(backbone, layer)',
  'heatmap = cam(xray_slice)',
  'p, sigma = ensemble.predict(x)',
  'if sigma > tau: flag_for_review()',
  '',
  'class Agent:',
  '    def act(self, task):',
  '        plan = self.llm(task)',
  '        return crew.dispatch(plan)',
  '',
  'sign = isl.recognise(hands)',
  'caption.push(translate(sign))',
  '',
  'def build_portfolio(robots):',
  '    return factory.assemble(robots)',
]

/** Scrolling code screen. Call update(t) every frame; it redraws ~12×/s. */
export function makeCodeScreen(accent: string, seed = 0, w = 512, h = 384) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  let last = -1
  const update = (t: number) => {
    const step = Math.floor(t * 12)
    if (step === last) return
    last = step
    g.fillStyle = 'rgba(4,10,30,0.92)'
    g.fillRect(0, 0, w, h)
    g.strokeStyle = accent
    g.globalAlpha = 0.5
    g.strokeRect(2, 2, w - 4, h - 4)
    g.globalAlpha = 1
    g.font = '500 19px "JetBrains Mono", monospace'
    const lh = 26
    const scroll = (t * 22 + seed * 90) % (CODE.length * lh)
    for (let i = 0; i < 18; i++) {
      const idx = Math.floor((scroll / lh + i) % CODE.length)
      const y = 34 + i * lh - (scroll % lh)
      const line = CODE[idx]
      g.fillStyle = 'rgba(140,160,220,.35)'
      g.fillText(String(idx + 1).padStart(2, ' '), 12, y)
      g.fillStyle = '#d8e4ff'
      g.fillText(line, 52, y)
      // highlight keywords by overdrawing
      let x = 52
      for (const tok of line.split(/(\s+)/)) {
        const wd = g.measureText(tok).width
        if (/^(from|import|for|in|def|class|return|if)$/.test(tok)) {
          g.fillStyle = 'rgba(4,10,30,1)'
          g.fillRect(x, y - 18, wd, 22)
          g.fillStyle = accent
          g.fillText(tok, x, y)
        }
        x += wd
      }
    }
    // caret
    if (Math.floor(t * 2) % 2 === 0) {
      g.fillStyle = accent
      g.fillRect(52, h - 30, 11, 20)
    }
    tex.needsUpdate = true
  }
  update(0)
  return { tex, update }
}

/** Holographic UI block (navbar / hero / card) for DESIGNBOT's website build. */
export function makeUiBlock(kind: 'nav' | 'hero' | 'card' | 'chart', accent: string) {
  const w = 512
  const h = kind === 'nav' ? 80 : kind === 'hero' ? 260 : 300
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  g.clearRect(0, 0, w, h)
  g.fillStyle = 'rgba(30,20,70,0.55)'
  rr(g, 4, 4, w - 8, h - 8, 18)
  g.fill()
  g.lineWidth = 3
  g.strokeStyle = accent
  g.stroke()
  g.fillStyle = accent
  if (kind === 'nav') {
    g.beginPath()
    g.arc(44, h / 2, 16, 0, Math.PI * 2)
    g.fill()
    for (let i = 0; i < 4; i++) {
      g.globalAlpha = 0.6
      rr(g, 260 + i * 60, h / 2 - 6, 44, 12, 6)
      g.fill()
    }
  } else if (kind === 'hero') {
    g.globalAlpha = 0.95
    rr(g, 36, 50, 300, 30, 10)
    g.fill()
    g.globalAlpha = 0.5
    rr(g, 36, 100, 380, 16, 8)
    g.fill()
    rr(g, 36, 128, 320, 16, 8)
    g.fill()
    g.globalAlpha = 1
    rr(g, 36, 180, 150, 44, 22)
    g.fill()
  } else if (kind === 'card') {
    g.globalAlpha = 0.35
    rr(g, 30, 30, w - 60, 140, 14)
    g.fill()
    g.globalAlpha = 0.9
    rr(g, 30, 196, 260, 22, 8)
    g.fill()
    g.globalAlpha = 0.5
    rr(g, 30, 236, 360, 14, 7)
    g.fill()
  } else {
    g.globalAlpha = 0.9
    const vals = [0.4, 0.7, 0.55, 0.9, 0.65, 0.8]
    vals.forEach((v, i) => {
      rr(g, 40 + i * 74, h - 40 - v * 200, 46, v * 200, 8)
      g.fill()
    })
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return { tex: t, aspect: w / h }
}

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath()
  g.moveTo(x + r, y)
  g.arcTo(x + w, y, x + w, y + h, r)
  g.arcTo(x + w, y + h, x, y + h, r)
  g.arcTo(x, y + h, x, y, r)
  g.arcTo(x, y, x + w, y, r)
  g.closePath()
}
