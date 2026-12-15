export interface PricingOffer {
  id: string
  family: 'Démarrer' | 'Construire' | 'Durer'
  title: string
  priceLabel: string
  unitLabel: string
  description: string
  included: string[]
  delivery: string
  paymentTerms: string
  ctaTo: string
  serviceSlug?: string
}

export const homePricingPreview = [
  {
    title: 'Applications web & SaaS',
    price: '9 000 €',
    unit: 'à partir de',
    description:
      'Interface, back-end, base de données, authentification, déploiement et version SaaS multi-utilisateurs.',
    to: '/services/applications-saas',
  },
  {
    title: 'Intégration IA',
    price: '2 000 €',
    unit: 'à partir de',
    description:
      'Assistant documentaire (RAG), agent de traitement, extraction de données ou analyse d’images.',
    to: '/services/integration-ia',
  },
  {
    title: 'Maintenance & renfort',
    price: '70 €/mois',
    unit: 'ou 350 €/jour en régie',
    description:
      'Suivi mensuel (TMA) pour faire vivre un produit, ou renfort fullstack ponctuel au sein de votre équipe.',
    to: '/services/maintenance-renfort',
  },
]

export const pricingOffers: PricingOffer[] = [
  {
    id: 'audit-cadrage',
    family: 'Démarrer',
    title: 'Audit et cadrage technique',
    priceLabel: '500 €',
    unitLabel: 'forfait',
    description:
      'Analyse du besoin, audit de l’existant, choix d’architecture, découpage en lots, estimation budgétaire et calendrier.',
    included: [
      'Entretien de cadrage et analyse de l’existant',
      'Note de cadrage de 5 à 10 pages',
      'Découpage en lots et proposition chiffrée ferme',
    ],
    delivery: 'Quelques jours ouvrés',
    paymentTerms: '[À CONFIRMER: modalités de paiement]',
    ctaTo: '/contact',
  },
  {
    id: 'site-vitrine',
    family: 'Démarrer',
    title: 'Site vitrine ou petite application',
    priceLabel: '1 500 €',
    unitLabel: 'prix moyen',
    description:
      'Site vitrine, portfolio, outil simple ou automatisation légère, pour les particuliers, les indépendants et les TPE.',
    included: [
      'Design responsive et accessibilité soignée',
      'Formulaire sécurisé et socle SEO technique',
      'Mise en ligne et code documenté',
    ],
    delivery: '1 à 2 semaines',
    paymentTerms: 'Paiement à la commande',
    ctaTo: '/contact',
    serviceSlug: 'sites-vitrines',
  },
  {
    id: 'application-saas',
    family: 'Construire',
    title: 'Application web ou SaaS sur mesure',
    priceLabel: '9 000 €',
    unitLabel: 'prix moyen',
    description:
      'Conception et développement d’une application complète : interface, back-end, base de données, authentification, déploiement. Version SaaS enrichie (multi-utilisateurs, facturation, tableaux de bord, API).',
    included: [
      'Architecture front-end, back-end et base de données',
      'Authentification, rôles, tableaux de bord et API',
      'Tests, environnement de recette et livraison par lots',
    ],
    delivery: '4 à 12 semaines',
    paymentTerms: '[À CONFIRMER: échéancier par lots]',
    ctaTo: '/contact',
    serviceSlug: 'applications-saas',
  },
  {
    id: 'integration-ia',
    family: 'Construire',
    title: 'Intégration IA et automatisation',
    priceLabel: '2 000 €',
    unitLabel: 'prix moyen',
    description:
      'Mise en place de services d’IA dans un produit ou un process existant : assistant documentaire (RAG), agent de traitement, extraction et classification, analyse d’images, automatisation.',
    included: [
      'Intégration ciblée dans votre outil ou workflow',
      'Mesure du gain de temps',
      'Documentation technique et d’exploitation',
    ],
    delivery: 'Selon périmètre défini au cadrage',
    paymentTerms: '[À CONFIRMER: modalités de paiement]',
    ctaTo: '/contact',
    serviceSlug: 'integration-ia',
  },
  {
    id: 'maintenance-tma',
    family: 'Durer',
    title: 'Maintenance, mise à jour, TMA',
    priceLabel: '70 €',
    unitLabel: 'par mois',
    description:
      'Suivi mensuel d’une application : corrections, mises à jour de sécurité, supervision, petites évolutions et maintenance.',
    included: [
      'Mises à jour de sécurité et dépendances',
      'Corrections d’anomalies et supervision',
      'Petites évolutions selon contrat',
    ],
    delivery: 'Abonnement mensuel',
    paymentTerms: 'Facturation mensuelle',
    ctaTo: '/contact',
    serviceSlug: 'maintenance-renfort',
  },
  {
    id: 'renfort-fullstack',
    family: 'Durer',
    title: 'Renfort fullstack (TJM)',
    priceLabel: '350 €',
    unitLabel: 'par jour',
    description:
      'Mise à disposition de mes compétences au sein d’une équipe existante (ESN, agence, startup) pour une durée courte.',
    included: [
      'Intégration directe à vos rituels et dépôts Git',
      'Développement front-end, back-end et intégration IA',
      'Code typé, testé et revu',
    ],
    delivery: 'Intervention ponctuelle ou récurrente',
    paymentTerms: 'Facturation mensuelle',
    ctaTo: '/contact',
    serviceSlug: 'maintenance-renfort',
  },
]
