export interface ServiceSummary {
  slug: string
  title: string
  shortDescription: string
  ctaLabel: string
  startingPrice: string
}

export interface ServiceDetail {
  slug: string
  title: string
  seoTitle: string
  seoDescription: string
  eyebrow: string
  intro: string
  startingPrice: string
  problem: string
  deliverables: string[]
  process: { title: string; detail: string }[]
  stack: string[]
  relatedSlugs: string[]
  faq: { question: string; answer: string }[]
}

export const homeServices: ServiceSummary[] = [
  {
    slug: 'applications-saas',
    title: 'Applications web & SaaS',
    shortDescription:
      'Un produit complet, de l’interface à la base de données : authentification, tableaux de bord, API, déploiement. Livré par lots, avec un socle typé et testé.',
    ctaLabel: 'Découvrir l’offre',
    startingPrice: '9 000 €',
  },
  {
    slug: 'integration-ia',
    title: 'Intégration IA & automatisation',
    shortDescription:
      'Un assistant documentaire, un agent de traitement, un pipeline d’extraction de données ou une analyse d’images. L’IA là où elle fait réellement gagner du temps — avec une mesure du gain et une documentation.',
    ctaLabel: 'Découvrir l’offre',
    startingPrice: '2 000 €',
  },
  {
    slug: 'maintenance-renfort',
    title: 'Maintenance & renfort',
    shortDescription:
      'Une TMA mensuelle pour faire vivre un produit, ou un renfort fullstack à la journée pour absorber un pic d’activité. Facturation mensuelle.',
    ctaLabel: 'Voir les modalités',
    startingPrice: '70 €/mois · 350 €/jour',
  },
]

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'sites-vitrines',
    title: 'Sites vitrines & petites applications',
    seoTitle: 'Sites vitrines et petites applications — NOVATEK',
    seoDescription:
      'Conception et développement de sites vitrines, portfolios et outils simples à prix clair. Livraison en 1 à 2 semaines.',
    eyebrow: 'Démarrer',
    intro:
      'Un site vitrine, un portfolio ou une petite application métier livrée rapidement, avec un code propre et sans abonnement inutile.',
    startingPrice: '1 500 €',
    problem:
      'Les indépendants, professions libérales et TPE ont souvent le choix entre un modèle générique lent et difficile à faire évoluer, ou une prestation surdimensionnée. Vous avez besoin d’un site fiable, rapide, bien référencé et simple à maintenir.',
    deliverables: [
      'Site vitrine responsive ou petite application métier',
      'Formulaire de contact sécurisé avec validation et anti-spam',
      'Optimisation SEO technique (balises, sitemap, données structurées)',
      'Accessibilité clavier et performance mobile soignée',
      'Code source documenté et hébergement configuré (Vercel ou équivalent)',
    ],
    process: [
      {
        title: 'Brief & arborescence',
        detail: 'Validation des pages, des contenus et de l’objectif du site.',
      },
      {
        title: 'Développement',
        detail: 'Intégration responsive, accessibilité et branchement du formulaire.',
      },
      {
        title: 'Mise en ligne',
        detail: 'Tests multi-écrans, configuration du domaine et passation.',
      },
    ],
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    relatedSlugs: ['applications-saas', 'maintenance-renfort'],
    faq: [
      {
        question: 'Quel est le délai habituel pour un site vitrine ?',
        answer:
          'Comptez 1 à 2 semaines selon la disponibilité des textes et des visuels.',
      },
      {
        question: 'Suis-je propriétaire du code et du nom de domaine ?',
        answer:
          'Oui, intégralement. Le dépôt et les accès de déploiement vous appartiennent.',
      },
    ],
  },
  {
    slug: 'applications-saas',
    title: 'Applications web & SaaS sur mesure',
    seoTitle: 'Applications web et SaaS sur mesure — NOVATEK',
    seoDescription:
      'Développement complet d’applications web et SaaS sur mesure : interface, back-end, base de données, authentification et déploiement.',
    eyebrow: 'Construire',
    intro:
      'De la note de cadrage à la mise en production : un produit complet, multi-utilisateurs, typé et testé, livré par lots.',
    startingPrice: '9 000 €',
    problem:
      'Entre des tableurs qui atteignent leurs limites et des logiciels standards inadaptés à votre métier, les PME et startups perdent du temps et de la fiabilité. Construire un outil dédié demande une architecture saine dès le départ.',
    deliverables: [
      'Interface utilisateur complète et design system cohérent',
      'Back-end API, base de données relationnelle et authentification',
      'Fonctionnalités SaaS (multi-utilisateurs, tableaux de bord, facturation, API)',
      'Tests automatisés, environnement de recette et documentation technique',
      'Déploiement en production et transfert de compétences',
    ],
    process: [
      {
        title: 'Cadrage & architecture',
        detail: 'Note de cadrage, modèle de données et découpage en lots priorisés.',
      },
      {
        title: 'Développement itératif',
        detail: 'Livraisons hebdomadaires sur environnement de recette avec validations.',
      },
      {
        title: 'Recette & production',
        detail: 'Tests de bout en bout, mise en production et documentation de reprise.',
      },
    ],
    stack: ['Nuxt 4', 'React / Next.js', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Supabase', 'Docker'],
    relatedSlugs: ['integration-ia', 'maintenance-renfort'],
    faq: [
      {
        question: 'Combien de temps dure le développement d’une application ?',
        answer:
          'De 4 à 12 semaines selon le périmètre fonctionnel défini lors du cadrage.',
      },
      {
        question: 'Mon équipe pourra-t-elle reprendre le code ensuite ?',
        answer:
          'Oui. Le code est écrit en TypeScript strict, structuré, testé et accompagné d’une documentation de prise en main.',
      },
    ],
  },
  {
    slug: 'integration-ia',
    title: 'Intégration IA & automatisation',
    seoTitle: 'Intégration IA et automatisation métier — NOVATEK',
    seoDescription:
      'Intégration pragmatique de l’IA dans vos outils : assistant documentaire (RAG), agents de traitement, extraction de données et computer vision.',
    eyebrow: 'Construire',
    intro:
      'Des briques d’intelligence artificielle utiles, intégrées à vos processus existants, avec mesure du gain de temps et documentation.',
    startingPrice: '2 000 €',
    problem:
      'Beaucoup de projets d’IA restent au stade du prototype inutilisable en production : latence imprévisible, coûts non maîtrisés ou résultats non vérifiables. L’IA doit répondre à un goulot d’étranglement concret.',
    deliverables: [
      'Assistant documentaire (RAG) connecté à vos sources internes',
      'Agent de traitement de demandes, extraction et classification de données',
      'Analyse et traitement d’images (computer vision)',
      'Automatisation de tâches répétitives avec garde-fous et journalisation',
      'Mesure du gain de temps et documentation d’exploitation',
    ],
    process: [
      {
        title: 'Qualification du cas d’usage',
        detail: 'Vérification des données disponibles, des contraintes et du gain attendu.',
      },
      {
        title: 'Prototype évalué',
        detail: 'Jeu de test représentatif avant intégration dans votre produit ou workflow.',
      },
      {
        title: 'Intégration & suivi',
        detail: 'Déploiement, maîtrise des coûts d’API et documentation.',
      },
    ],
    stack: ['FastAPI', 'TypeScript', 'OpenAI', 'Anthropic', 'PostgreSQL / pgvector', 'Docker'],
    relatedSlugs: ['applications-saas', 'maintenance-renfort'],
    faq: [
      {
        question: 'Faut-il déjà avoir une application pour intégrer de l’IA ?',
        answer:
          'Non. L’intégration peut se greffer sur un outil existant, un CRM ou prendre la forme d’un microservice dédié.',
      },
      {
        question: 'Comment maîtrisez-vous les coûts des modèles ?',
        answer:
          'Par le choix du modèle adapté à chaque tâche, le filtrage en amont et le suivi de la consommation.',
      },
    ],
  },
  {
    slug: 'maintenance-renfort',
    title: 'Maintenance (TMA) & renfort fullstack',
    seoTitle: 'Maintenance applicative (TMA) et renfort fullstack — NOVATEK',
    seoDescription:
      'Suivi mensuel d’application (TMA) dès 70 €/mois ou renfort fullstack en régie à 350 €/jour pour ESN, agences et startups.',
    eyebrow: 'Durer',
    intro:
      'Deux formats souples pour sécuriser un produit en production ou renforcer une équipe technique sur une durée courte.',
    startingPrice: '70 €/mois · 350 €/jour',
    problem:
      'Un produit en ligne demande des mises à jour de sécurité et des corrections régulières. À l’inverse, une ESN, une agence ou une startup face à un pic d’activité a besoin d’un développeur immédiatement opérationnel sans lancer un recrutement.',
    deliverables: [
      'TMA mensuelle : corrections, mises à jour de sécurité, supervision et petites évolutions',
      'Renfort fullstack à la journée : intégration dans votre équipe (Git, Scrum, revues de code)',
      'Reprise et assainissement progressif de codebases existantes',
      'Compte-rendu régulier et facturation mensuelle claire',
    ],
    process: [
      {
        title: 'Prise de connaissance',
        detail: 'Revue du dépôt, des environnements et des priorités.',
      },
      {
        title: 'Intervention continue',
        detail: 'Traitement des tickets TMA ou participation aux sprints de votre équipe.',
      },
      {
        title: 'Suivi mensuel',
        detail: 'Bilan du temps passé et des prochains chantiers.',
      },
    ],
    stack: ['Vue / Nuxt', 'React / Next.js', 'TypeScript', 'Node.js', 'FastAPI', 'PostgreSQL'],
    relatedSlugs: ['applications-saas', 'sites-vitrines'],
    faq: [
      {
        question: 'Comment fonctionne le renfort fullstack pour les ESN et agences ?',
        answer:
          'Intervention en marque blanche ou intégrée à votre équipe, facturée au tarif journalier de 350 € avec facturation mensuelle.',
      },
      {
        question: 'La TMA inclut-elle de nouvelles fonctionnalités ?',
        answer:
          'Elle couvre les corrections, la sécurité, la supervision et de petites évolutions. Les lots plus importants font l’objet d’un chiffrage dédié.',
      },
    ],
  },
]
