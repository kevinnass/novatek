export interface ProjectItem {
  slug: string
  name: string
  tagline: string
  category: string
  status: string
  problem: string
  solution: string
  demonstrates: string[]
  stack: string[]
  liveUrl: string | null
  screenshot: string | null
}

export const projects: ProjectItem[] = [
  {
    slug: 'jobtracker',
    name: 'JobTracker',
    tagline: 'Suivi de candidatures, extension Chrome et analyse d’offres par IA.',
    category: 'Application web & IA',
    status: 'Projet personnel',
    problem:
      'Suivre ses candidatures dans un tableur devient vite ingérable dès que les échanges et les offres se multiplient.',
    solution:
      'Un tableau de bord de suivi couplé à une extension navigateur pour capturer une offre en un clic, avec analyse par IA pour extraire l’entreprise, le poste, le salaire, les missions et les compétences.',
    demonstrates: [
      'Architecture Nuxt 4 + Vue 3 + TypeScript strict',
      'Intégration d’une brique d’extraction structurée par LLM (Groq / LLaMA 3.1)',
      'Synchronisation entre extension navigateur, état client (Pinia) et base Supabase',
    ],
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Tailwind', 'Pinia', 'Supabase', 'Groq (LLaMA 3.1)', 'Vercel'],
    liveUrl: 'https://job-tracker-opal-ten.vercel.app',
    screenshot: null,
  },
  {
    slug: 'gallery-la',
    name: 'Gallery-La',
    tagline: 'Galerie et portfolio multimédia pour créateurs (image, audio, design).',
    category: 'Plateforme web & 3D',
    status: 'Projet personnel',
    problem:
      'Un créateur doit souvent assembler plusieurs outils séparés pour présenter des images, des pistes audio et des projets visuels cohérents.',
    solution:
      'Une plateforme de portfolio multimédia réunissant gestion de projets, organisation par glisser-déposer et rendu 3D interactif dans le navigateur.',
    demonstrates: [
      'Application React 19 typée en TypeScript avec gestion d’état Redux Toolkit',
      'Rendu 3D temps réel avec Three.js intégré à une interface soignée',
      'Stockage et persistance des médias via Supabase',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind', 'Supabase', 'Three.js', 'Redux Toolkit'],
    liveUrl: null,
    screenshot: null,
  },
  {
    slug: 'bcn-student-life',
    name: 'Bcn-Student-Life',
    tagline: 'Guide interactif pour étudiants internationaux à Barcelone.',
    category: 'Application mobile-first',
    status: 'Projet personnel',
    problem:
      'Centraliser les lieux, démarches, conseils et parcours utiles aux étudiants internationaux qui s’installent à Barcelone.',
    solution:
      'Un guide interactif pensé pour une consultation rapide sur mobile et organisé par usages du quotidien.',
    demonstrates: [
      'Structuration éditoriale orientée usages et navigation mobile',
      'Conception produit issue d’une expérience terrain à Barcelone',
    ],
    stack: ['Vue.js', '[À CONFIRMER: stack complète]'],
    liveUrl: 'https://github.com/PierreCompagnonEpitech/bcn-student-life',
    screenshot: null,
  },
]
