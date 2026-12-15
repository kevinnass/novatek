# TODO — contenus et informations à fournir

Ce fichier liste tout ce qui reste à confirmer ou fournir pour mettre le site NOVATEK en ligne.

## Validé lors de la conception

- [x] Langue : français uniquement pour la v1 (`lang="fr"`).
- [x] Grille tarifaire : alignée sur le business plan (`500 €`, `1 500 €`, `9 000 €`, `2 000 €`, `70 €/mois`, `350 €/jour`).
- [x] Hébergeur : Vercel.
- [x] Prestataire e-mail : Brevo.
- [x] Délai de réponse affiché : 1 jour ouvré.
- [x] Adresse e-mail publique : `nassarakevin@gmail.com`.
- [x] Liens LinkedIn, GitHub, Malt et adresse postale retirés du site public selon demande.
- [x] URLs ajoutées : JobTracker (`https://job-tracker-opal-ten.vercel.app`) et Bcn-Student-Life (`https://github.com/PierreCompagnonEpitech/bcn-student-life`).
- [x] Logos de base présents dans `public/logo/` (`symbole.png`, `favicon-32.png`, `apple-touch-icon-180.png`, `logo-vertical.png`).

## Bloquants avant mise en ligne

| # | Information | Où elle apparaît | Statut |
|---|---|---|---|
| 1 | Nom de domaine exact | `app/data/site.ts`, `.env` (`NUXT_PUBLIC_SITE_URL`), canonical, OG, sitemap | `[À CONFIRMER]` |
| 2 | Téléphone hébergeur (Vercel) | `app/data/site.ts` → `app/pages/mentions-legales.vue` | `[À CONFIRMER]` |
| 3 | Médiateur de la consommation | `app/data/site.ts` → `app/pages/mentions-legales.vue` | `[À DÉSIGNER]` |
| 4 | URL live de `Gallery-La` | `app/data/projects.ts` → `/realisations/gallery-la` | `[À CONFIRMER]` |
| 5 | Captures d’écran des 3 projets | `public/images/projects/` + `app/data/projects.ts` | `[À CONFIRMER]` |
| 6 | Stack complète de `Bcn-Student-Life` | `app/data/projects.ts` → `/realisations/bcn-student-life` (`Vue.js` renseigné) | `[À CONFIRMER]` |
| 7 | Lockup horizontal SVG transparent | Header, image OG (optionnel, `symbole.png` + texte en place) | `[À CONFIRMER]` |
| 8 | Portrait de Kevin (optionnel) | `app/data/site.ts` → `app/pages/a-propos.vue` | `[À CONFIRMER]` |
| 9 | Lien de prise de rendez-vous (Cal.com, Calendly…) | `app/data/site.ts` → `app/pages/contact.vue` (masqué tant que `null`) | `[À CONFIRMER]` |
| 10 | Modalités de paiement détaillées | `app/data/pricing.ts` → `app/pages/tarifs.vue` | `[À CONFIRMER]` |
| 11 | Périmètre exact « Ce qui n’est pas inclus » | `app/pages/tarifs.vue` | `[À CONFIRMER]` |

## Vérifications légales & qualité avant publication

- [ ] Configurer `BREVO_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` et vérifier le domaine dans Brevo.
- [ ] Vérifier la durée de conservation des données (12 mois proposé) et les transferts hors UE dans `app/pages/politique-de-confidentialite.vue`.
- [ ] Exécuter un audit Lighthouse mobile et une vérification visuelle complète sur Chrome (360 à 1440 px) une fois les captures et le domaine renseignés.
