# Sujai Samraj · AI Factory Portfolio

An interactive 3D portfolio in which five robots (CODEBOT, BRAINBOT, DESIGNBOT, DATABOT and BOSSBOT) build and present Sujai's work.

**Stack:** React 18, TypeScript, Vite, Tailwind CSS, Three.js with React Three Fiber and drei, @react-three/postprocessing, Framer Motion.

## Run it

```bash
npm install
npm run dev            # local dev server
npm run build          # production build in dist/ (deploy to Vercel, Netlify or GitHub Pages)
npm run build:single   # one self-contained index.html in dist-single/
```

## Edit your content: `src/data/content.ts`

All text lives in this one file. Nothing in it was invented, and **empty fields stay hidden** until you fill them in:

| Field | What to add |
|---|---|
| `CONTACT.email` | Your email address. The Email link appears once this is set. |
| `CONTACT.linkedin` | Your LinkedIn URL, if you want one. Leave it blank to hide the link. |
| `CONTACT.cvUrl` | Put `cv.pdf` in `public/`, then set this to `'/cv.pdf'`. |
| `PROJECTS[].github` / `.demo` | Repository and demo links for each project. Until you add one, the project links to your GitHub profile. |
| `PROJECTS[].results` | Measured outcomes only, e.g. `'mAP50 0.91 on test set'`. |
| `CREATIVE`, `DATA_SCIENCE` | Remove or reword anything you'd rather not show. |

## How it works

- `src/three/Robot.tsx` builds every robot in code: a shared body plan, with each robot's identity set by its accent colour and accessories (headphones, glass brain dome, twin antennae, backpack with a data cube, tie and tablet). Robots have no GLB files to download, so the 3D scene stays light. Animations include blinking, pointer-tracking eyes, happy eyes on hover, waving, typing, thinking, building, walking and carrying.
- `src/three/Factory.tsx` holds the lab: workstations, live code screens, a neural network with travelling pulses, a holographic website that assembles itself, data cubes and a bar chart, a journey globe (India → Indonesia → Malaysia → France), animated circuit traces, particles, a cursor-following light, a camera rig and bloom.
- `src/ui/` contains the hero, the robot dock, the section panels, the project workspace and the **2D fallback** (`Scene2D` + `Robot2D`, matching SVG twins of the robots).
- **Performance:** the 3D engine is lazy-loaded. Phones, low-memory devices, `prefers-reduced-motion` and browsers without WebGL get the 2D factory (~96 KB gzipped). `PerformanceMonitor` drops bloom and resolution if the frame rate falls. Visitors can switch views with the 2D/3D button.
- **Accessibility and SEO:** keyboard-navigable dock and panels, Esc to close, visible focus, a skip link and reduced-motion support. `index.html` carries meta and Open Graph tags, Person JSON-LD, and a static crawlable copy of the content.
- **Shareable links:** `#projects`, `#ai`, `#design`, `#data`, `#about`, `#contact`.
