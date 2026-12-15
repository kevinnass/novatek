<script setup lang="ts">
interface Props {
  surface?: 'dark' | 'light'
  interactive?: boolean
}

withDefaults(defineProps<Props>(), {
  surface: 'light',
  interactive: false,
})
</script>

<template>
  <div
    class="rounded-card border p-7 transition-all duration-200"
    :class="[
      surface === 'dark' ? 'border-line-dark bg-ink-2 text-white' : 'border-line-light bg-white text-ink',
      interactive
        ? surface === 'dark'
          ? 'hover:-translate-y-0.5 hover:border-white/25'
          : 'hover:-translate-y-0.5 hover:border-ink/25'
        : '',
    ]"
  >
    <slot />
  </div>
</template>
