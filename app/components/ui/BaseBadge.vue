<script setup lang="ts">
interface Props {
  surface?: 'dark' | 'light'
  accent?: boolean
}

withDefaults(defineProps<Props>(), {
  surface: 'dark',
  accent: false,
})
</script>

<template>
  <span
    class="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em]"
    :class="
      surface === 'dark'
        ? 'border-line-dark bg-ink-2/70 text-white/90'
        : 'border-line-light bg-white text-ink'
    "
  >
    <span v-if="accent" class="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
    <slot />
  </span>
</template>
