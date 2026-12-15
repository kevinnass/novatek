export interface NavItem {
  label: string
  to: string
}

export interface SocialLink {
  label: string
  href: string | null
  placeholder: string
}

export const siteConfig = {
  brand: 'NOVATEK',
  tagline: 'Studio indépendant de développement web, SaaS et IA.',
  founder: {
    name: 'Kevin Nassara',
    legalName: 'Kevin NASSARA',
    role: 'Développeur confirmé',
    experienceSummary: 'Près de trois ans d’expérience en environnement produit',
    education: [
      'Master en ingénierie logicielle, EPITECH Paris (2020–2025)',
      'Spécialisation Internet des objets, EPITECH Barcelone (2023–2024)',
    ],
    portrait: null as string | null,
  },
  legal: {
    status: 'Entrepreneur individuel (micro-entreprise), activité libérale non réglementée (BNC)',
    address: '35 bis rue Hébert, 91310 Leuville-sur-Orge',
    siren: '134 119 007',
    siret: '134 119 007 00018',
    ape: '6201Z — Programmation informatique',
    registration: 'RNE',
    startDate: '01/01/2027',
    vatMention: 'TVA non applicable, art. 293 B du CGI',
    isVatApplicable: false,
    mediator: '[À DÉSIGNER — obligatoire pour les clients particuliers]',
    host: {
      name: 'Vercel Inc.',
      address: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
      website: 'https://vercel.com',
      phone: '[À CONFIRMER: téléphone hébergeur]',
    },
    emailProvider: 'Brevo (Sendinblue SAS)',
  },
  contact: {
    domain: '[À CONFIRMER: nom de domaine]',
    email: '[À CONFIRMER: adresse e-mail]',
    emailHref: null as string | null,
    responseDelay: '1 jour ouvré',
    bookingUrl: null as string | null,
    availability: 'Disponible à partir de janvier 2027',
  },
  socials: [
    { label: 'LinkedIn', href: null, placeholder: '[À CONFIRMER: profil LinkedIn]' },
    { label: 'GitHub', href: null, placeholder: '[À CONFIRMER: profil GitHub]' },
    { label: 'Malt', href: null, placeholder: '[À CONFIRMER: profil Malt]' },
  ] satisfies SocialLink[],
  navigation: [
    { label: 'Services', to: '/services' },
    { label: 'Réalisations', to: '/realisations' },
    { label: 'Tarifs', to: '/tarifs' },
    { label: 'À propos', to: '/a-propos' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavItem[],
  technologies: [
    'Nuxt',
    'Vue',
    'TypeScript',
    'Tailwind',
    'Node.js',
    'NestJS',
    'PostgreSQL',
    'Supabase',
    'FastAPI',
    'OpenAI',
    'Anthropic',
    'Docker',
    'Vercel',
  ],
  methodSteps: [
    {
      step: '01',
      title: 'Cadrage',
      description:
        'Un appel, un brief écrit, une note de cadrage chiffrée. On décide quoi construire, et surtout quoi ne pas construire.',
    },
    {
      step: '02',
      title: 'Conception',
      description:
        'Architecture, modèle de données, écrans clés. Vous validez avant la première ligne de code.',
    },
    {
      step: '03',
      title: 'Développement',
      description:
        'Livraisons par lots, environnement de recette, tests. Vous voyez le produit avancer chaque semaine.',
    },
    {
      step: '04',
      title: 'Mise en production & maintenance',
      description:
        'Déploiement, supervision, documentation. Je reste disponible pour les évolutions.',
    },
  ],
  principles: [
    {
      title: 'Un interlocuteur unique.',
      description:
        'Vous parlez à la personne qui conçoit et qui code. Pas de chef de projet intermédiaire, pas de sous-traitance en cascade.',
    },
    {
      title: 'Près de trois ans en environnement produit.',
      description:
        'SaaS, IA, microservices, design system : une expérience de production, pas seulement des projets d’école.',
    },
    {
      title: 'L’IA intégrée, pas exposée.',
      description:
        'Une brique utile, mesurée et documentée. Pas de démonstration qui ne survit pas au passage en production.',
    },
    {
      title: 'Un code que vous pouvez reprendre.',
      description:
        'TypeScript, tests, documentation. Le projet ne dépend pas de ma présence pour continuer à vivre.',
    },
    {
      title: 'Des prix lisibles.',
      description: 'Une grille publique, un devis détaillé, pas de coût caché.',
    },
    {
      title: 'Basé en Île-de-France.',
      description: 'Échanges à distance partout en France, déplacements ponctuels chez le client.',
    },
  ],
}
