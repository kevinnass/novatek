<script setup lang="ts">
import { siteConfig } from '~/data/site'
</script>

<template>
  <section class="relative overflow-hidden bg-ink pb-20 pt-28 text-white lg:pb-28 lg:pt-40">
    <UiNetworkPattern />

    <div class="container-novatek relative z-10">
      <div class="mx-auto max-w-4xl text-center">
        <div class="mb-6 flex flex-wrap items-center justify-center gap-3">
          <span class="label-mono text-grey-light">Studio indépendant — Île-de-France</span>
          <UiBaseBadge surface="dark" accent>
            {{ siteConfig.contact.availability }}
          </UiBaseBadge>
        </div>

        <h1 class="font-display font-semibold tracking-tight text-white">
          Applications web, SaaS et <span class="text-cyan">IA</span> sur mesure
        </h1>

        <p class="mx-auto mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light sm:text-[1.125rem]">
          NOVATEK conçoit et développe des produits web pour les PME, les startups et les agences.
          Un interlocuteur unique, du cadrage à la mise en production — et un code documenté que
          vous pouvez reprendre.
        </p>

        <div class="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <UiBaseButton to="/contact" variant="primary">
            Discuter de votre projet
          </UiBaseButton>
          <UiBaseButton to="/realisations" variant="secondary-dark">
            Voir les réalisations
          </UiBaseButton>
        </div>

        <p class="mt-6 text-sm text-grey-light">
          Réponse sous {{ siteConfig.contact.responseDelay }}. Premier échange de 30 minutes, sans
          engagement.
        </p>
      </div>
    </div>
  </section>
</template>
