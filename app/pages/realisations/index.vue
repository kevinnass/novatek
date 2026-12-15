<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
  title: 'Réalisations — Projets web, SaaS et IA | NOVATEK',
  description:
    'Trois projets personnels développés de bout en bout : JobTracker, Gallery-La et Bcn-Student-Life.',
})

useBreadcrumbJsonLd([
  { name: 'Accueil', path: '/' },
  { name: 'Réalisations', path: '/realisations' },
])
</script>

<template>
  <div>
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <p class="label-mono mb-3 text-cyan">Projets personnels</p>
        <h1 class="font-display font-semibold text-white">Réalisations</h1>
        <p class="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light">
          Trois projets personnels, développés de bout en bout. Le contexte, le problème et les
          choix techniques sont expliqués pour montrer concrètement ma façon de construire.
        </p>

        <div class="mt-12 grid gap-6 md:grid-cols-2">
          <CardsProjectCard
            v-for="project in projects"
            :key="project.slug"
            :project="project"
          />
        </div>
      </div>
    </section>

    <SectionsCtaSection />
  </div>
</template>
