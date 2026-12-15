<script setup lang="ts">
import type { ProjectItem } from '~/data/projects'

defineProps<{
  project: ProjectItem
}>()
</script>

<template>
  <UiBaseCard surface="dark" interactive class="flex h-full flex-col justify-between">
    <div>
      <div
        class="mb-6 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-line-dark bg-ink-3"
      >
        <NuxtImg
          v-if="project.screenshot"
          :src="project.screenshot"
          :alt="`Capture d’écran du projet ${project.name}`"
          width="800"
          height="500"
          loading="lazy"
          class="h-full w-full object-cover"
        />
        <div v-else class="flex flex-col items-center justify-center px-4 text-center">
          <p class="font-display text-xl font-semibold text-white">{{ project.name }}</p>
          <p class="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-grey-light">
            Capture à venir
          </p>
        </div>
      </div>

      <div class="mb-3 flex flex-wrap items-center gap-2">
        <UiBaseBadge surface="dark" accent>{{ project.status }}</UiBaseBadge>
        <span class="font-mono text-[11px] uppercase tracking-[0.08em] text-grey-light">
          {{ project.category }}
        </span>
      </div>

      <h3 class="font-display text-[1.375rem] font-semibold text-white">
        {{ project.name }}
      </h3>
      <p class="mt-2.5 text-[15px] leading-relaxed text-grey-light">
        {{ project.tagline }}
      </p>

      <ul class="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies utilisées">
        <li
          v-for="tech in project.stack"
          :key="tech"
          class="rounded-md border border-line-dark bg-ink px-2.5 py-1 font-mono text-[11px] text-white/85"
        >
          {{ tech }}
        </li>
      </ul>
    </div>

    <div class="mt-6 flex items-center justify-between gap-4 border-t border-line-dark pt-5">
      <UiArrowLink :to="`/realisations/${project.slug}`" surface="dark">
        Voir le projet
      </UiArrowLink>
      <a
        v-if="project.liveUrl"
        :href="project.liveUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 text-xs font-medium text-grey-light transition-colors hover:text-white"
      >
        <span>Site live</span>
        <Icon name="lucide:external-link" class="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  </UiBaseCard>
</template>
