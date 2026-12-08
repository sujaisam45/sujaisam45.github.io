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
  location: 'Rouen, France',
  availability: 'Open to a 6-month internship, February to July 2027',
  summary:
    'AI & Data Science graduate pursuing the Programme Grande École (PGE) + MSc AI for Business at NEOMA Business School. Inventor on a published Indian patent application and author of 3 research publications (IEEE, Scopus). Hands-on with Python, machine learning, deep learning, computer vision and LLM applications, with a focus on AI agents, automation and data-driven solutions to real business problems.',
}

export const EXPERIENCE = [
  {
    role: 'AI & Computer Vision Intern',
    org: 'Telkom University',
    place: 'Bandung, Indonesia',
    period: 'Jan 2025',
    points: [
      'Developed and evaluated YOLO, MobileNetV2 and SSD models for real-time waste classification and object detection.',
      'Built computer vision pipelines in Python and OpenCV covering preprocessing, training and inference.',
      'Improved classification accuracy and reduced inference latency for deployment, using transfer learning and systematic model evaluation.',
      'Worked with an international research team on AI-driven environmental sustainability.',
    ],
  },
  {
    role: 'IoT Developer Intern',
    org: 'Universiti Sains Islam Malaysia',
    place: 'Nilai, Malaysia',
    period: 'Jul 2024',
    points: [
      'Developed an IoT livestock monitoring system combining RFID and cloud data management for real-time animal identification and tracking.',
      'Built Python + Flask backend modules for real-time processing, monitoring and reporting.',
      'Automated manual farm record-keeping, reducing administrative workload.',
    ],
  },
]

export const PUBLICATIONS = [
  { title: 'Comparative Evaluation of Deep Learning Models for Real-Time Waste Classification', venue: 'Jurnal RESTI (Scopus-indexed, Q3)', year: '2026' },
  { title: 'Virtual Assistant Using Silent Speech Recognition for Speech Impairments Assistance', venue: 'IEEE Conference Publication', year: '2026' },
  { title: 'Diabetic Retinopathy Prediction Using Deep Learning Techniques', venue: 'IEEE Conference Publication', year: '2026' },
]

export const PATENT = {
  title: 'Real-Time Indian Sign Language Translation System Using Landmark-Based Gesture Recognition and Neural Network Classification',
  detail: 'Published Indian Patent Application IN202641063594 A1 · Inventor',
}

export const SKILLS = [
  { group: 'AI & machine learning', items: ['Machine learning', 'Deep learning', 'Computer vision', 'NLP', 'Transfer learning', 'Explainable AI', 'Model evaluation'] },
  { group: 'Generative AI', items: ['LLMs', 'AI agents & multi-agent systems', 'RAG', 'LLM evaluation', 'Prompt engineering', 'Claude API'] },
  { group: 'Frameworks & tools', items: ['TensorFlow', 'PyTorch', 'Keras', 'scikit-learn', 'OpenCV', 'Hugging Face Transformers', 'FastAPI', 'Flask', 'Streamlit', 'React', 'Docker', 'Git'] },
  { group: 'Programming & data', items: ['Python', 'SQL', 'R', 'Pandas', 'NumPy', 'EDA', 'Statistical analysis', 'Data visualisation'] },
  { group: 'Edge & IoT', items: ['Raspberry Pi', 'Arduino', 'RFID', 'IoT systems'] },
]

export const LANGUAGES = ['English: professional working proficiency', 'French: A2']

export const CONTACT = {
  /** GitHub profile URL — hidden until set (e.g. 'https://github.com/sujaisam45') */
  github: '',
  githubHandle: 'sujaisam45',
  /** e.g. 'sujai@example.com' — left blank on purpose; hidden until set */
  email: 'sujaisam2004@gmail.com',
  /** full LinkedIn URL — hidden until set */
  linkedin: '',
  /** drop your CV into /public as cv.pdf and set this to '/cv.pdf' — hidden until set */
  cvUrl: 'Sujai_Samraj_CV.pdf',
}

export const EDUCATION = [
  {
    degree: 'B.Tech, Artificial Intelligence and Data Science',
    school: 'Coimbatore Institute of Technology',
    place: 'Coimbatore, India',
    period: 'Oct 2022 – May 2026',
    note: 'First Class',
  },
  {
    degree: 'Programme Grande École (PGE), Master in Management',
    school: 'NEOMA Business School',
    place: 'Rouen, France',
    period: 'Sep 2026 – present',
    note: '',
  },
  {
    degree: 'MSc AI for Business',
    school: 'NEOMA Business School',
    place: 'Rouen, France',
    period: 'Sep 2026 – present',
    note: '',
  },
]

/** Journey stops shown by BOSSBOT on the holographic globe (lat/lon used for the 3D globe). */
export const JOURNEY = [
  { country: 'India', label: 'B.Tech in AI & Data Science, Coimbatore Institute of Technology', lat: 11.0, lon: 77.0 },
  { country: 'Malaysia', label: 'IoT Developer Intern, Universiti Sains Islam Malaysia (Jul 2024): RFID livestock monitoring', lat: 2.8, lon: 101.8 },
  { country: 'Indonesia', label: 'AI & Computer Vision Intern, Telkom University, Bandung (Jan 2025): real-time waste classification', lat: -6.9, lon: 107.6 },
  { country: 'France', label: 'MiM + MSc AI for Business, NEOMA Business School, Rouen', lat: 49.4, lon: 1.1 },
]

export const HIGHLIGHTS = [
  'Inventor on published Indian patent application IN202641063594 A1 (real-time Indian Sign Language translation)',
  '3 research publications in 2026: two IEEE conference papers and one Scopus-indexed journal article',
  'AI and IoT internships in Indonesia and Malaysia',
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
    tagline: 'Real-time waste detection for automated sorting',
    description:
      'Real-time waste classification and object detection, developed during an AI & Computer Vision internship at Telkom University. YOLO, MobileNetV2 and SSD models were trained and compared with transfer learning, then tuned for accuracy and inference latency for deployment.',
    stack: ['Python', 'YOLO', 'MobileNetV2', 'SSD', 'OpenCV', 'Transfer learning'],
    results: ['Published as “Comparative Evaluation of Deep Learning Models for Real-Time Waste Classification”, Jurnal RESTI (Scopus-indexed, Q3), 2026'],
    accent: '#4ade9b',
    glyph: 'detect',
  },
  {
    id: 'isl-translator',
    title: 'Indian Sign Language Translator',
    tagline: 'Real-time sign-to-text translation',
    description:
      'A real-time Indian Sign Language translation system that uses MediaPipe hand landmarks and a neural-network classifier to turn gestures into text, deployed on edge hardware to make everyday communication more accessible.',
    stack: ['Python', 'TensorFlow', 'MediaPipe', 'OpenCV', 'Streamlit', 'Raspberry Pi 5'],
    results: ['Recognises 66 ISL gesture classes', 'Runs real-time inference on a Raspberry Pi 5'],
    badges: ['Published Indian patent application IN202641063594 A1'],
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
      'A DenseNet121 model that classifies cervical spine X-rays as fracture, dislocation or normal. It uses two-stage transfer learning, and Grad-CAM heatmaps show clinicians where the model is looking. A Streamlit web app delivers real-time diagnosis with visual explanations, completing an end-to-end AI-assisted imaging workflow.',
    stack: ['Python', 'TensorFlow', 'DenseNet121', 'Grad-CAM', 'OpenCV', 'Streamlit'],
    results: ['3-class classification: fracture, dislocation, normal', 'Real-time diagnosis web app with visual explanations'],
    badges: ['Journal manuscript in preparation'],
    accent: '#ffc861',
    glyph: 'spine',
  },
]

/* ───────────────────────── AI SKILLS (BRAINBOT) ───────────────────────── */

export const AI_SKILLS = [
  {
    group: 'Computer vision',
    items: ['Real-time object detection (YOLO, MobileNetV2, SSD)', 'Medical X-ray classification (DenseNet121)', 'Sign language recognition with MediaPipe on Raspberry Pi 5'],
  },
  {
    group: 'Deep learning you can trust',
    items: ['Grad-CAM explainability', 'Two-stage transfer learning', 'Systematic model evaluation'],
  },
  {
    group: 'LLMs & agents',
    items: ['AI agents & multi-agent systems', 'LLM extraction pipelines (Claude API)', 'RAG and LLM evaluation harnesses'],
  },
  {
    group: 'Research',
    items: ['Published patent application (Indian Sign Language translation)', '2 IEEE conference papers + 1 Scopus-indexed journal article (2026)'],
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
  strengths: ['Python, SQL, R', 'Pandas & NumPy', 'Data cleaning & EDA', 'Statistical analysis', 'Data visualisation', 'Predictive modelling'],
}
