export interface FaqItem {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: 'Combien coûte un site web ou une application ?',
    answer:
      'Comptez en moyenne 1 500 € pour un site vitrine ou une petite application, et 9 000 € pour une application web ou un SaaS sur mesure. Un audit et cadrage technique est proposé à 500 €. Le devis ferme est établi après cadrage.',
  },
  {
    question: 'Combien de temps faut-il pour un projet ?',
    answer:
      '1 à 2 semaines pour un site vitrine, 4 à 12 semaines pour une application ou un SaaS, selon le périmètre. Le calendrier est précisé dans la note de cadrage.',
  },
  {
    question: 'Travaillez-vous à distance ?',
    answer:
      'Oui, partout en France. NOVATEK est basé à Leuville-sur-Orge (91), avec des déplacements ponctuels en Île-de-France.',
  },
  {
    question: 'Pouvez-vous reprendre un projet existant ?',
    answer:
      'Oui, après un audit technique. Je documente l’existant, j’identifie les risques et je propose un plan de reprise par lots.',
  },
  {
    question: 'Comment intégrez-vous l’IA ?',
    answer:
      'Par une brique ciblée : assistant documentaire (RAG), agent de traitement, extraction et classification de données, analyse d’images. Chaque intégration est livrée avec une mesure du gain et une documentation.',
  },
  {
    question: 'Êtes-vous disponible pour une mission courte ?',
    answer:
      'Oui. Le renfort fullstack est facturé à la journée (350 €/jour), pour les ESN, les agences et les startups qui ont un pic d’activité ou une compétence manquante.',
  },
  {
    question: 'Qui est derrière NOVATEK ?',
    answer:
      'Kevin Nassara, développeur confirmé, diplômé d’EPITECH Paris. Pas d’équipe, pas d’intermédiaire : vous parlez directement à la personne qui code.',
  },
  {
    question: 'Quelles technologies utilisez-vous ?',
    answer:
      'Nuxt, Vue, TypeScript, Tailwind, Node.js, NestJS, PostgreSQL, Supabase, FastAPI, Docker, Vercel, ainsi que les modèles d’OpenAI et d’Anthropic pour les briques d’IA.',
  },
]
