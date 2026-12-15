<script setup lang="ts">
interface Props {
  to?: string
  href?: string
  surface?: 'dark' | 'light'
}

withDefaults(defineProps<Props>(), {
  to: undefined,
  href: undefined,
  surface: 'light',
})
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="group inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors"
    :class="surface === 'dark' ? 'text-cyan hover:text-cyan/80' : 'text-blue hover:text-blue/80'"
  >
    <span><slot /></span>
    <span
      class="inline-block transition-transform duration-150 group-hover:translate-x-[3px]"
      aria-hidden="true"
    >
      →
    </span>
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    class="group inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors"
    :class="surface === 'dark' ? 'text-cyan hover:text-cyan/80' : 'text-blue hover:text-blue/80'"
  >
    <span><slot /></span>
    <span
      class="inline-block transition-transform duration-150 group-hover:translate-x-[3px]"
      aria-hidden="true"
    >
      →
    </span>
  </a>
</template>
