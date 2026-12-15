<script setup lang="ts">
interface Props {
  to?: string
  href?: string
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary-dark' | 'secondary-light'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  to: undefined,
  href: undefined,
  type: 'button',
  variant: 'primary',
  disabled: false,
})

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'

  if (props.variant === 'primary') {
    return `${base} bg-blue text-white hover:bg-blue/90 focus-visible:ring-offset-ink`
  }

  if (props.variant === 'secondary-light') {
    return `${base} border border-line-light bg-transparent text-ink hover:bg-ink/5 focus-visible:ring-offset-sand`
  }

  return `${base} border border-line-dark bg-transparent text-white hover:bg-white/5 focus-visible:ring-offset-ink`
})
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <a v-else-if="href" :href="href" :class="classes">
    <slot />
  </a>
  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
