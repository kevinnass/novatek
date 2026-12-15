<script setup lang="ts">
import type { ServiceSummary } from '~/data/services'

defineProps<{
  service: ServiceSummary
}>()
</script>

<template>
  <UiBaseCard surface="dark" interactive class="flex h-full flex-col justify-between">
    <div>
      <div class="mb-4 flex items-center justify-between gap-2">
        <UiBaseBadge surface="dark" accent>
          {{ service.startingPrice }}
        </UiBaseBadge>
      </div>
      <h3 class="font-display text-[1.375rem] font-semibold text-white">
        {{ service.title }}
      </h3>
      <p class="mt-3 text-[15px] leading-relaxed text-grey-light">
        {{ service.shortDescription }}
      </p>
    </div>

    <div class="mt-6 pt-4">
      <UiArrowLink :to="`/services/${service.slug}`" surface="dark">
        {{ service.ctaLabel }}
      </UiArrowLink>
    </div>
  </UiBaseCard>
</template>
