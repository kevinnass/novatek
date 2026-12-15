<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-ink text-white">
    <LayoutAppHeader />

    <main id="main-content" class="flex flex-1 items-center py-24">
      <div class="container-novatek text-center">
        <p class="label-mono text-cyan">Erreur {{ error.statusCode || 404 }}</p>
        <h1 class="mt-4 font-display font-semibold text-white">Cette page n’existe pas.</h1>
        <p class="mx-auto mt-4 max-w-md text-[1.0625rem] text-grey-light">
          Le lien est peut-être obsolète, ou la page a été déplacée.
        </p>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <UiBaseButton to="/" variant="primary">Retour à l’accueil</UiBaseButton>
          <UiBaseButton to="/realisations" variant="secondary-dark">
            Voir les réalisations
          </UiBaseButton>
          <UiBaseButton to="/contact" variant="secondary-dark">Me contacter</UiBaseButton>
        </div>
      </div>
    </main>

    <LayoutAppFooter />
  </div>
</template>
