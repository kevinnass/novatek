<script setup lang="ts">
import { siteConfig } from '~/data/site'
</script>

<template>
  <section class="border-t border-line-dark bg-ink py-10 text-white">
    <div class="container-novatek">
      <p class="label-mono mb-5 text-center text-grey-light">
        Les technologies que j’utilise au quotidien
      </p>
      <ul
        class="flex flex-wrap items-center justify-center gap-2.5"
        aria-label="Technologies maîtrisées"
      >
        <li
          v-for="tech in siteConfig.technologies"
          :key="tech"
          class="rounded-full border border-line-dark bg-ink-2 px-3.5 py-1.5 font-mono text-xs text-white/90"
        >
          {{ tech }}
        </li>
      </ul>
    </div>
  </section>
</template>
