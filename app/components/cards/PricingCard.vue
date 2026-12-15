<script setup lang="ts">
interface Props {
  title: string
  price: string
  unit: string
  description: string
  to: string
  ctaLabel?: string
  surface?: 'dark' | 'light'
}

withDefaults(defineProps<Props>(), {
  ctaLabel: 'Voir le détail',
  surface: 'dark',
})
</script>

<template>
  <UiBaseCard :surface="surface" interactive class="flex h-full flex-col justify-between">
    <div>
      <h3
        class="font-display text-lg font-semibold"
        :class="surface === 'dark' ? 'text-white' : 'text-ink'"
      >
        {{ title }}
      </h3>

      <div class="mt-4 flex items-baseline gap-2">
        <span
          class="font-display text-3xl font-bold"
          :class="surface === 'dark' ? 'text-white' : 'text-ink'"
        >
          {{ price }}
        </span>
        <span
          class="font-mono text-xs uppercase tracking-[0.06em]"
          :class="surface === 'dark' ? 'text-cyan' : 'text-blue'"
        >
          {{ unit }}
        </span>
      </div>

      <p
        class="mt-4 text-[15px] leading-relaxed"
        :class="surface === 'dark' ? 'text-grey-light' : 'text-grey-body'"
      >
        {{ description }}
      </p>
    </div>

    <div class="mt-6 pt-4">
      <UiArrowLink :to="to" :surface="surface">
        {{ ctaLabel }}
      </UiArrowLink>
    </div>
  </UiBaseCard>
</template>
