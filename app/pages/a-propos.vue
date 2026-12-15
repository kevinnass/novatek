<script setup lang="ts">
import { siteConfig } from '~/data/site'

useSeoMeta({
  title: 'À propos — Kevin Nassara, développeur confirmé | NOVATEK',
  description:
    'Kevin Nassara, développeur confirmé, diplômé d’EPITECH Paris. Près de trois ans d’expérience en SaaS et en IA en production.',
})

useBreadcrumbJsonLd([
  { name: 'Accueil', path: '/' },
  { name: 'À propos', path: '/a-propos' },
])

const experiences = [
  {
    company: 'Carviz',
    period: '2024–2025',
    summary:
      'Design system de plus de 50 composants, dashboards analytics et KPI, fonctionnalités d’IA de computer vision (upscale d’images, détourage, estimation automatisée de dommages), microservices back-end FastAPI, Supabase/PostgreSQL, tests et observabilité.',
  },
  {
    company: 'FCJM',
    period: '2023–2024',
    summary:
      'Fonctionnalités logistiques React/Next.js/Firebase, accessibilité WCAG et tests unitaires.',
  },
]
</script>

<template>
  <div>
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <p class="label-mono mb-3 text-cyan">Le fondateur</p>
        <h1 class="max-w-3xl font-display font-semibold text-white">
          Derrière NOVATEK, un développeur, pas une agence
        </h1>
        <p class="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light">
          NOVATEK est un studio indépendant porté par une seule personne :
          {{ siteConfig.founder.name }}, {{ siteConfig.founder.role.toLowerCase() }}.
        </p>
      </div>
    </section>

    <section class="section-pad border-t border-line-dark bg-ink text-white">
      <div class="container-novatek grid gap-12 lg:grid-cols-12">
        <div class="space-y-12 lg:col-span-8">
          <div>
            <p class="label-mono mb-2 text-cyan">Parcours</p>
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              Près de trois ans d’expérience en environnement produit
            </h2>
            <p class="mt-4 text-[1.0625rem] leading-relaxed text-grey-light">
              Cette expérience couvre le cadrage, la conception UI/UX, le front-end, le back-end,
              l’intégration de l’IA, la mise en production et la maintenance. Vous travaillez
              directement avec la personne qui conçoit l’architecture et écrit le code.
            </p>
          </div>

          <div class="space-y-4">
            <UiBaseCard v-for="exp in experiences" :key="exp.company" surface="dark">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-display text-xl font-semibold text-white">{{ exp.company }}</h3>
                <UiBaseBadge surface="dark">{{ exp.period }}</UiBaseBadge>
              </div>
              <p class="mt-3 text-[15px] leading-relaxed text-grey-light">
                {{ exp.summary }}
              </p>
            </UiBaseCard>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Formation</p>
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              Ingénierie logicielle et spécialisation IoT
            </h2>
            <ul class="mt-4 space-y-3">
              <li
                v-for="edu in siteConfig.founder.education"
                :key="edu"
                class="flex items-start gap-3 rounded-xl border border-line-dark bg-ink-2 p-4 text-[15px] text-white"
              >
                <Icon
                  name="lucide:graduation-cap"
                  class="mt-0.5 h-5 w-5 shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>{{ edu }}</span>
              </li>
            </ul>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Positionnement</p>
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              Ce que je ne fais pas
            </h2>
            <p class="mt-4 text-[1.0625rem] leading-relaxed text-grey-light">
              Pas d’IA magique, pas de technologies empilées pour faire moderne, pas de code que
              personne ne peut reprendre.
            </p>
          </div>
        </div>

        <aside class="space-y-6 lg:col-span-4">
          <UiBaseCard surface="dark">
            <div
              v-if="!siteConfig.founder.portrait"
              class="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-line-dark bg-ink-3 p-6 text-center"
            >
              <span class="font-display text-4xl font-bold text-white">KN</span>
              <span class="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-grey-light">
                [À CONFIRMER: portrait]
              </span>
            </div>

            <div class="mt-5">
              <p class="font-display text-lg font-semibold text-white">
                {{ siteConfig.founder.name }}
              </p>
              <p class="text-sm text-grey-light">{{ siteConfig.founder.role }}</p>
            </div>

            <div class="mt-5 border-t border-line-dark pt-5">
              <p class="label-mono text-cyan">Disponibilité</p>
              <p class="mt-1.5 text-sm font-medium text-white">
                {{ siteConfig.contact.availability }}
              </p>
            </div>
          </UiBaseCard>
        </aside>
      </div>
    </section>

    <SectionsCtaSection />
  </div>
</template>
