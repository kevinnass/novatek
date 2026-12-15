<script setup lang="ts">
import { siteConfig } from '~/data/site'
</script>

<template>
  <section class="section-pad border-t border-line-dark bg-ink text-white">
    <div class="container-novatek">
      <div class="grid items-center gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <UiSectionHeading
            eyebrow="Le studio"
            title="Derrière NOVATEK, un développeur, pas une agence"
            surface="dark"
          />

          <p class="mt-6 text-[1.0625rem] leading-relaxed text-grey-light">
            Je m’appelle {{ siteConfig.founder.name }}. J’ai obtenu un Master en ingénierie
            logicielle à EPITECH Paris, avec une spécialisation IoT à EPITECH Barcelone. J’ai passé
            près de trois ans en environnement produit, entre design system, dashboards analytics,
            microservices et fonctionnalités d’IA en production.
          </p>

          <div class="mt-7">
            <UiArrowLink to="/a-propos" surface="dark">
              En savoir plus sur mon parcours
            </UiArrowLink>
          </div>
        </div>

        <div class="lg:col-span-5">
          <UiBaseCard surface="dark">
            <p class="label-mono text-cyan">{{ siteConfig.founder.role }}</p>
            <p class="mt-3 font-display text-2xl font-semibold text-white">
              {{ siteConfig.founder.name }}
            </p>
            <ul class="mt-5 space-y-3 border-t border-line-dark pt-5 text-sm text-grey-light">
              <li v-for="edu in siteConfig.founder.education" :key="edu" class="flex gap-2.5">
                <Icon
                  name="lucide:check"
                  class="mt-0.5 h-4 w-4 shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>{{ edu }}</span>
              </li>
              <li class="flex gap-2.5">
                <Icon
                  name="lucide:check"
                  class="mt-0.5 h-4 w-4 shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>{{ siteConfig.founder.experienceSummary }}</span>
              </li>
            </ul>
          </UiBaseCard>
        </div>
      </div>
    </div>
  </section>
</template>
