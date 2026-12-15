<script setup lang="ts">
interface Props {
  eyebrow: string
  title: string
  subtitle?: string
  surface?: 'dark' | 'light'
  align?: 'left' | 'center'
}

withDefaults(defineProps<Props>(), {
  subtitle: undefined,
  surface: 'light',
  align: 'left',
})
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <p
      class="label-mono mb-3"
      :class="surface === 'dark' ? 'text-cyan' : 'text-blue'"
    >
      {{ eyebrow }}
    </p>
    <h2
      class="font-display font-semibold"
      :class="surface === 'dark' ? 'text-white' : 'text-ink'"
    >
      {{ title }}
    </h2>
    <p
      v-if="subtitle"
      class="mt-4 text-[1.0625rem] leading-relaxed"
      :class="surface === 'dark' ? 'text-grey-light' : 'text-grey-body'"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
