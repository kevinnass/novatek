<script setup lang="ts">
import { projects } from '~/data/projects'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const project = computed(() => projects.find((item) => item.slug === slug.value))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Réalisation introuvable' })
}

useSeoMeta({
  title: () => `${project.value?.name ?? 'Projet'} — Réalisation | NOVATEK`,
  description: () => project.value?.tagline ?? '',
})

useBreadcrumbJsonLd(() => [
  { name: 'Accueil', path: '/' },
  { name: 'Réalisations', path: '/realisations' },
  { name: project.value?.name ?? 'Projet', path: `/realisations/${slug.value}` },
])
</script>

<template>
  <div v-if="project">
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <div class="mb-6">
          <UiArrowLink to="/realisations" surface="dark">
            Toutes les réalisations
          </UiArrowLink>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <UiBaseBadge surface="dark" accent>{{ project.status }}</UiBaseBadge>
          <span class="label-mono text-grey-light">{{ project.category }}</span>
        </div>

        <h1 class="mt-4 font-display font-semibold text-white">
          {{ project.name }}
        </h1>

        <p class="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light">
          {{ project.tagline }}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-4">
          <UiBaseButton v-if="project.liveUrl" :href="project.liveUrl" variant="primary">
            Ouvrir le projet
          </UiBaseButton>
          <span v-else class="font-mono text-xs text-grey-light">
            URL live : [À CONFIRMER]
          </span>
        </div>
      </div>
    </section>

    <section class="section-pad border-t border-line-dark bg-ink text-white">
      <div class="container-novatek grid gap-12 lg:grid-cols-12">
        <div class="space-y-10 lg:col-span-8">
          <div
            class="flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-card border border-line-dark bg-ink-2"
          >
            <NuxtImg
              v-if="project.screenshot"
              :src="project.screenshot"
              :alt="`Capture d’écran de ${project.name}`"
              width="1200"
              height="675"
              class="h-full w-full object-cover"
            />
            <div v-else class="px-6 text-center">
              <p class="font-display text-2xl font-semibold text-white">{{ project.name }}</p>
              <p class="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-grey-light">
                Capture à venir
              </p>
            </div>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Problème</p>
            <h2 class="font-display text-2xl font-semibold text-white">Le besoin de départ</h2>
            <p class="mt-3 text-[1.0625rem] leading-relaxed text-grey-light">
              {{ project.problem }}
            </p>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Solution</p>
            <h2 class="font-display text-2xl font-semibold text-white">Ce que j’ai construit</h2>
            <p class="mt-3 text-[1.0625rem] leading-relaxed text-grey-light">
              {{ project.solution }}
            </p>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Apports</p>
            <h2 class="font-display text-2xl font-semibold text-white">Ce que ça démontre</h2>
            <ul class="mt-4 space-y-2.5">
              <li
                v-for="point in project.demonstrates"
                :key="point"
                class="flex items-start gap-2.5 text-[15px] text-grey-light"
              >
                <Icon
                  name="lucide:check"
                  class="mt-0.5 h-4 w-4 shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </div>

        <aside class="lg:col-span-4">
          <UiBaseCard surface="dark">
            <p class="label-mono text-cyan">Stack technique</p>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="tech in project.stack"
                :key="tech"
                class="rounded-md border border-line-dark bg-ink px-2.5 py-1 font-mono text-xs text-white/90"
              >
                {{ tech }}
              </li>
            </ul>
          </UiBaseCard>
        </aside>
      </div>
    </section>

    <SectionsCtaSection />
  </div>
</template>
