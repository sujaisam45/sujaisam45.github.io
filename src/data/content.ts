/**
 * ──────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES HERE.
 *  Rule: nothing invented. Empty fields are hidden in the UI,
 *  so fill them in (results, repo links, email, CV) and they appear.
 * ──────────────────────────────────────────────────────────────
 */

export type RobotId = 'code' | 'brain' | 'design' | 'data' | 'boss'

export interface RobotDef {
  id: RobotId
  name: string
  role: string
  accent: string
  /** short line in the hover speech bubble */
  hover: string
  /** conversational intro typed out when the robot is clicked */
  intro: string
  /** what the section is called in navigation */
  section: string
  hash: string
}

export const ROBOTS: RobotDef[] = [
  {
    id: 'code',
    name: 'CODEBOT',
    role: 'Lead software engineer',
    accent: '#38e1ff',
    hover: 'Psst. Want to see what we shipped?',
    intro:
      "Compiling greeting… done. I'm CODEBOT, lead engineer on this floor. Five of Sujai's builds are in my queue. Pick one and I'll open its workspace.",
    section: 'Projects',
    hash: 'projects',
  },
  {
    id: 'brain',
    name: 'BRAINBOT',
    role: 'AI & machine learning specialist',
    accent: '#a78bfa',
    hover: 'I think in layers. Ask me anything.',
    intro:
      "Hello, human. I'm BRAINBOT. I think in layers, like the networks floating around me. Let me walk you through the models Sujai builds, and how he makes them explain themselves.",
    section: 'AI skills',
    hash: 'ai',
  },
  {
    id: 'design',
    name: 'DESIGNBOT',
    role: 'Creative designer',
    accent: '#f472d0',
    hover: 'Ooh, a visitor! Like the decor?',
    intro:
      "Ooh, a visitor! I'm DESIGNBOT. I turn ideas into things you can touch and click. This whole factory? My handiwork, with Sujai holding the blueprint.",
    section: 'Creative work',
    hash: 'design',
  },
  {
    id: 'data',
    name: 'DATABOT',
    role: 'Data analyst',
    accent: '#4ade9b',
    hover: 'Careful, these cubes are full of data!',
    intro:
      'DATABOT reporting! I haul the data cubes around here. Every cube is a dataset, and every dataset is hiding a story. Here is how Sujai finds it.',
    section: 'Data science',
    hash: 'data',
  },
  {
    id: 'boss',
    name: 'BOSSBOT',
    role: 'Project manager',
    accent: '#ffc861',
    hover: 'Welcome aboard. I run this crew.',
    intro:
      "Welcome to the factory. I'm BOSSBOT. I keep this crew on schedule and on mission. Let me introduce the human behind the robots.",
    section: 'About',
    hash: 'about',
  },
]

export const robotById = (id: RobotId) => ROBOTS.find((r) => r.id === id)!

/* ───────────────────────── PROFILE ───────────────────────── */

export const PROFILE = {
  name: 'Sujai Samraj',
  short: 'Sujai',
  titles: ['AI Engineer', 'AI Product Builder', 'Future AI Product Manager'],
  headline: 'Welcome to My AI Universe.',
  sub: "I'm Sujai. I build intelligent solutions at the intersection of AI, technology and business.",
}

export const CONTACT = {
  github: 'https://github.com/sujaisam45',
  githubHandle: 'sujaisam45',
  /** e.g. 'sujai@example.com' — left blank on purpose; hidden until set */
  email: '',
  /** full LinkedIn URL — hidden until set */
  linkedin: '',
  /** drop your CV into /public as cv.pdf and set this to '/cv.pdf' — hidden until set */
  cvUrl: '',
}

export const EDUCATION = [
  {
    degree: 'B.Tech, Artificial Intelligence and Data Science',
    school: 'Coimbatore Institute of Technology',
    place: 'Coimbatore, India',
    period: '2022 – 2026',
    note: 'First Class',
  },
  {
    degree: 'Master in Management (MiM)',
    school: 'NEOMA Business School',
    place: 'Rouen, France',
    period: 'From 2026',
    note: '',
  },
  {
    degree: 'MSc AI for Business',
    school: 'NEOMA Business School',
    place: 'Rouen, France',
    period: 'From 2026',
    note: '',
  },
]

/** Journey stops shown by BOSSBOT on the holographic globe (lat/lon used for the 3D globe). */
export const JOURNEY = [
  { country: 'India', label: 'B.Tech in AI & Data Science, Coimbatore Institute of Technology', lat: 11.0, lon: 77.0 },
  { country: 'Indonesia', label: 'International internship: IoT, machine learning and AI-driven sustainability', lat: -6.2, lon: 106.8 },
  { country: 'Malaysia', label: 'International internship: IoT, machine learning and AI-driven sustainability', lat: 3.1, lon: 101.7 },
  { country: 'France', label: 'MiM + MSc AI for Business, NEOMA Business School, Rouen', lat: 49.4, lon: 1.1 },
]

export const HIGHLIGHTS = [
  'Indian patent application IN202641063594 A1: a real-time Indian Sign Language translation system',
  'Multiple IEEE and journal publications',
  'International internships in Malaysia and Indonesia',
]

export const AMBITION =
  'Combining an engineering foundation in AI with business training at NEOMA, Sujai is working toward AI product management: deciding what intelligent products should exist, and getting them built.'

/* ───────────────────────── PROJECTS ───────────────────────── */

export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  stack: string[]
  /** measured outcomes only — leave empty rather than estimate */
  results: string[]
  github?: string
  demo?: string
  /** extra fact chips (e.g. patent, publication) */
  badges?: string[]
  accent: string
  glyph: 'detect' | 'hand' | 'pulse' | 'agents' | 'spine'
}

export const PROJECTS: Project[] = [
  {
    id: 'waste-yolov8',
    title: 'Waste Classification using YOLOv8',
    tagline: 'Computer vision that sorts waste',
    description:
      'An object-detection system built on YOLOv8 that identifies and classifies waste items in images, a building block for smarter, automated waste sorting.',
    stack: ['YOLOv8', 'Object detection', 'Computer vision'],
    results: [],
    accent: '#4ade9b',
    glyph: 'detect',
  },
  {
    id: 'isl-translator',
    title: 'Indian Sign Language Translator',
    tagline: 'Real-time sign-to-text translation',
    description:
      'A real-time translation system for Indian Sign Language that recognises signs from video and turns them into text, aimed at making everyday communication more accessible.',
    stack: ['Computer vision', 'Deep learning', 'Real-time inference'],
    results: [],
    badges: ['Indian patent application IN202641063594 A1'],
    accent: '#38e1ff',
    glyph: 'hand',
  },
  {
    id: 'disease-prediction',
    title: 'Medical Disease Prediction System',
    tagline: 'Machine learning for early diagnosis support',
    description:
      'A machine-learning system that predicts the likelihood of disease, designed as a decision-support aid rather than a replacement for clinical judgement.',
    stack: ['Machine learning', 'Classification', 'Healthcare AI'],
    results: [],
    accent: '#ff7aa8',
    glyph: 'pulse',
  },
  {
    id: 'multi-agent',
    title: 'Multi-Agent AI Application',
    tagline: 'Specialised AI agents that collaborate',
    description:
      'An application in which several specialised AI agents divide a problem between them and coordinate their work, the same idea this factory is built around.',
    stack: ['Multi-agent systems', 'LLMs', 'Agent orchestration'],
    results: [],
    accent: '#a78bfa',
    glyph: 'agents',
  },
  {
    id: 'spineguard',
    title: 'SpineGuard',
    tagline: 'Explainable cervical spine injury detection',
    description:
      'Automated cervical spine injury classification from medical images using a DenseNet121 backbone, with Grad-CAM heatmaps that show clinicians where the model is looking, ensemble prediction, and uncertainty quantification for safer clinical deployment. Began as a B.Tech final project and is now being written up as a journal manuscript.',
    stack: ['DenseNet121', 'Grad-CAM', 'Ensemble learning', 'Uncertainty quantification', 'Medical imaging'],
    results: [],
    badges: ['Journal manuscript in preparation'],
    accent: '#ffc861',
    glyph: 'spine',
  },
]

/* ───────────────────────── AI SKILLS (BRAINBOT) ───────────────────────── */

export const AI_SKILLS = [
  {
    group: 'Computer vision',
    items: ['Object detection with YOLOv8', 'Medical image classification (DenseNet121)', 'Real-time sign language recognition'],
  },
  {
    group: 'Deep learning you can trust',
    items: ['Grad-CAM explainability', 'Ensemble prediction', 'Uncertainty quantification'],
  },
  {
    group: 'LLMs & agents',
    items: ['Multi-agent application design', 'LLM extraction pipelines (Anthropic API)', 'Automated evaluation harnesses'],
  },
  {
    group: 'Research',
    items: ['Patent application (Indian Sign Language translation)', 'IEEE and journal publications'],
  },
]

/* ───────────────────────── CREATIVE WORK (DESIGNBOT) ───────────────────────── */

export const CREATIVE = [
  {
    title: 'Paris AI Agent City',
    text: 'A web app that visualises a multi-agent AI system as a living 3D Paris, so you can watch agents work.',
    tags: ['3D visualisation', 'Multi-agent AI'],
  },
  {
    title: 'Contract Intelligence',
    text: 'A React + Vite + Tailwind front end with a “legal exhibit” design motif, on a FastAPI back end that extracts contract clauses with an LLM pipeline.',
    tags: ['React', 'Tailwind', 'FastAPI'],
  },
  {
    title: 'GPS Track Optimizer',
    text: 'An interactive web demo that cleans noisy GPS tracks, built as a working prototype for an internship application.',
    tags: ['Web demo', 'Prototyping'],
  },
  {
    title: 'This AI Factory',
    text: 'The portfolio you are standing in: five robots, a 3D lab and a 2D fallback, built with React Three Fiber.',
    tags: ['React Three Fiber', 'Framer Motion'],
  },
]

/* ───────────────────────── DATA SCIENCE (DATABOT) ───────────────────────── */

export const DATA_SCIENCE = {
  foundation: 'B.Tech in Artificial Intelligence and Data Science, now applied to business decisions through NEOMA’s MSc AI for Business.',
  work: [
    { title: 'Medical Disease Prediction System', text: 'Predictive modelling on health data for decision support.' },
    { title: 'Contract Intelligence', text: 'Confidence-threshold review queues and an automated eval harness, built on the CUAD dataset.' },
    { title: 'GPS Track Optimizer', text: 'Cleaning noisy location data into usable tracks.' },
  ],
  strengths: ['Data cleaning', 'Predictive modelling', 'Model evaluation', 'Data-driven decision making'],
}
