<script setup lang="ts">
import { siteConfig } from '~/data/site'
</script>

<template>
  <section class="section-pad bg-sand-2 text-ink">
    <div class="container-novatek">
      <UiSectionHeading
        eyebrow="Pourquoi NOVATEK"
        title="Ce que vous achetez, au-delà du code"
        surface="light"
      />

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(principle, index) in siteConfig.principles"
          :key="principle.title"
          class="reveal"
          :data-reveal-delay="index * 60"
        >
          <UiBaseCard surface="light" class="h-full">
            <div class="mb-3 h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            <h3 class="font-display text-lg font-semibold text-ink">
              {{ principle.title }}
            </h3>
            <p class="mt-2.5 text-[15px] leading-relaxed text-grey-body">
              {{ principle.description }}
            </p>
          </UiBaseCard>
        </div>
      </div>
    </div>
  </section>
</template>
