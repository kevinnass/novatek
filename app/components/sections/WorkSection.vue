<script setup lang="ts">
import { projects } from '~/data/projects'
</script>

<template>
  <section class="section-pad border-t border-line-dark bg-ink text-white">
    <div class="container-novatek">
      <UiSectionHeading
        eyebrow="Projets personnels"
        title="Trois projets, trois problèmes différents"
        subtitle="Des produits que j’ai conçus et développés de bout en bout, pour montrer concrètement comment je travaille."
        surface="dark"
      />

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <div
          v-for="(project, index) in projects"
          :key="project.slug"
          class="reveal"
          :data-reveal-delay="index * 60"
        >
          <CardsProjectCard :project="project" />
        </div>
      </div>

      <div class="mt-10">
        <UiArrowLink to="/realisations" surface="dark">
          Voir tous les projets
        </UiArrowLink>
      </div>
    </div>
  </section>
</template>
