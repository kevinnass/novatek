<script setup lang="ts">
useReveal()

const route = useRoute()
const config = useRuntimeConfig()
const baseUrl = computed(() => config.public.siteUrl.replace(/\/$/, ''))
const canonicalUrl = computed(() => `${baseUrl.value}${route.path}`)
const ogImageUrl = computed(() => `${baseUrl.value}/og/novatek-og.png`)

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  ogSiteName: 'NOVATEK',
  ogType: 'website',
  ogLocale: 'fr_FR',
  ogUrl: canonicalUrl,
  ogImage: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  twitterImage: ogImageUrl,
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
