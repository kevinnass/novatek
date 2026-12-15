<script setup lang="ts">
import { siteConfig } from '~/data/site'
</script>

<template>
  <section class="section-pad bg-sand text-ink">
    <div class="container-novatek">
      <UiSectionHeading
        eyebrow="Comment je travaille"
        title="Un cadre simple, des livraisons visibles"
        surface="light"
      />

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(step, index) in siteConfig.methodSteps"
          :key="step.step"
          class="reveal"
          :data-reveal-delay="index * 60"
        >
          <UiBaseCard surface="light" class="h-full">
            <span class="label-mono text-blue">{{ step.step }}</span>
            <h3 class="mt-3 font-display text-xl font-semibold text-ink">
              {{ step.title }}
            </h3>
            <p class="mt-3 text-[15px] leading-relaxed text-grey-body">
              {{ step.description }}
            </p>
          </UiBaseCard>
        </div>
      </div>
    </div>
  </section>
</template>
