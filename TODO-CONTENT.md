# TODO — contenus et informations à fournir

Ce fichier liste tout ce qui reste à confirmer ou fournir pour mettre le site NOVATEK en ligne.

## Validé lors de la conception

- [x] Langue : français uniquement pour la v1 (`lang="fr"`).
- [x] Grille tarifaire : alignée sur le business plan (`500 €`, `1 500 €`, `9 000 €`, `2 000 €`, `70 €/mois`, `350 €/jour`).
- [x] Hébergeur : Vercel.
- [x] Prestataire e-mail : Brevo.
- [x] Délai de réponse affiché : 1 jour ouvré.
- [x] Logos de base présents dans `public/logo/` (`symbole.png`, `favicon-32.png`, `apple-touch-icon-180.png`, `logo-vertical.png`).

## Bloquants avant mise en ligne

| # | Information | Où elle apparaît | Statut |
|---|---|---|---|
| 1 | Nom de domaine exact | `app/data/site.ts`, `.env` (`NUXT_PUBLIC_SITE_URL`), canonical, OG, sitemap | `[À CONFIRMER]` |
| 2 | Adresse e-mail publique | `app/data/site.ts` (footer, contact, CTA, mentions légales, confidentialité) | `[À CONFIRMER]` |
| 3 | Téléphone hébergeur (Vercel) | `app/data/site.ts` → `app/pages/mentions-legales.vue` | `[À CONFIRMER]` |
| 4 | Médiateur de la consommation | `app/data/site.ts` → `app/pages/mentions-legales.vue` | `[À DÉSIGNER]` |
| 5 | URL live des 3 projets | `app/data/projects.ts` → `/realisations` et `/realisations/[slug]` | `[À CONFIRMER]` |
| 6 | Captures d’écran des 3 projets | `public/images/projects/` + `app/data/projects.ts` | `[À CONFIRMER]` |
| 7 | Stack exacte de `Bcn-Student-Life` | `app/data/projects.ts` → `/realisations/bcn-student-life` | `[À CONFIRMER]` |
| 8 | Lockup horizontal SVG transparent | Header, image OG (optionnel, `symbole.png` + texte en place) | `[À CONFIRMER]` |
| 9 | Portrait de Kevin (optionnel) | `app/data/site.ts` → `app/pages/a-propos.vue` | `[À CONFIRMER]` |
| 10 | Liens LinkedIn, GitHub, Malt | `app/data/site.ts` (footer, `/a-propos`, `/contact`, JSON-LD `sameAs`) | `[À CONFIRMER]` |
| 11 | Lien de prise de rendez-vous (Cal.com, Calendly…) | `app/data/site.ts` → `app/pages/contact.vue` (masqué tant que `null`) | `[À CONFIRMER]` |
| 12 | Modalités de paiement détaillées | `app/data/pricing.ts` → `app/pages/tarifs.vue` | `[À CONFIRMER]` |
| 13 | Périmètre exact « Ce qui n’est pas inclus » | `app/pages/tarifs.vue` | `[À CONFIRMER]` |

## Vérifications légales & qualité avant publication

- [ ] Configurer `BREVO_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` et vérifier le domaine dans Brevo.
- [ ] Vérifier la durée de conservation des données (12 mois proposé) et les transferts hors UE dans `app/pages/politique-de-confidentialite.vue`.
- [ ] Exécuter un audit Lighthouse mobile et une vérification visuelle complète sur Chrome (360 à 1440 px) une fois les captures et le domaine renseignés.
