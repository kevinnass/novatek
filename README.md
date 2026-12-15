# NOVATEK — Site public

Site vitrine et vitrine d’offres du studio indépendant **NOVATEK** (Kevin Nassara), développé avec **Nuxt 4**, **Vue 3**, **TypeScript strict** et **Tailwind CSS 3.4**.

## Prérequis

- **Node.js** 22 LTS
- **pnpm** 10+

## Installation et commandes

```bash
pnpm install
pnpm dev
```

Autres commandes disponibles :

- `pnpm build` — build de production
- `pnpm preview` — prévisualisation du build de production
- `pnpm typecheck` — vérification TypeScript (`vue-tsc`)
- `pnpm lint` — vérification ESLint (`@nuxt/eslint`)
- `pnpm format` — formatage Prettier
- `pnpm test` — tests unitaires Vitest (`shared/contact-schema.ts`)

Le projet démarre avec `pnpm dev` sans variable d’environnement obligatoire.

## Variables d’environnement

Copier `.env.example` vers `.env` :

| Variable | Obligatoire | Description |
|---|---|---|
| `NUXT_PUBLIC_SITE_URL` | Recommandée | URL canonique du site (ex. `https://novatek.fr`), utilisée pour les balises `canonical`, Open Graph et `sitemap.xml`. |
| `NUXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optionnelle | Domaine Plausible pour la mesure d’audience sans cookie. Si vide, aucun script n’est chargé. |
| `BREVO_API_KEY` | Production | Clé API transactionnelle Brevo. En développement, si absente, les envois du formulaire sont simulés dans les logs serveur. En production, l’API renvoie `503`. |
| `CONTACT_TO_EMAIL` | Production | Adresse de réception des demandes de contact. |
| `CONTACT_FROM_EMAIL` | Production | Adresse d’expédition vérifiée dans Brevo. |

## Formulaire de contact (`POST /api/contact`)

- Schéma Zod partagé dans `shared/contact-schema.ts`.
- Champ honeypot `website` masqué hors écran.
- Limitation de débit en mémoire par IP : 5 requêtes par fenêtre de 10 minutes. **Note serverless** : sur Vercel ou tout hébergement serverless multi-instances, cette limite s’applique par instance et est réinitialisée lors d’un cold start.
- Échappement HTML systématique avant envoi via Brevo.

## Mise à jour des contenus

Tous les contenus métier sont centralisés dans `app/data/` :

- `app/data/site.ts` — identité, coordonnées, navigation, technologies, méthode, principes, mentions légales.
- `app/data/services.ts` — offres résumées et pages détail `/services/[slug]`.
- `app/data/projects.ts` — réalisations personnelles et stacks.
- `app/data/pricing.ts` — grille tarifaire issue du business plan.
- `app/data/faq.ts` — questions fréquentes.

Consulter `TODO-CONTENT.md` avant la mise en ligne pour remplacer les derniers éléments `[À CONFIRMER]`.

## Déploiement (Vercel)

1. Connecter le dépôt Git à un projet **Vercel** (preset Nuxt détecté automatiquement).
2. Renseigner les variables d’environnement dans Vercel (`NUXT_PUBLIC_SITE_URL`, `BREVO_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, et optionnellement `NUXT_PUBLIC_PLAUSIBLE_DOMAIN`).
3. Vérifier le domaine expéditeur dans Brevo avant la mise en production.
4. Lancer un déploiement et tester l’envoi réel depuis `/contact`.
