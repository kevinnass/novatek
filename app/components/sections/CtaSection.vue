<script setup lang="ts">
import { siteConfig } from '~/data/site'
</script>

<template>
  <section class="section-pad border-t border-line-dark bg-ink text-white">
    <div class="container-novatek">
      <div class="rounded-card border border-line-dark bg-ink-2 p-8 sm:p-12 lg:p-16">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="font-display font-semibold text-white">
            Un projet à cadrer, un produit à livrer ?
          </h2>
          <p class="mt-4 text-[1.0625rem] leading-relaxed text-grey-light">
            Décrivez le besoin en quelques lignes. Je vous réponds sous
            {{ siteConfig.contact.responseDelay }} avec une première lecture et, si c’est pertinent,
            une proposition de rendez-vous de 30 minutes.
          </p>

          <div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <UiBaseButton to="/contact" variant="primary">
              Discuter de votre projet
            </UiBaseButton>
            <UiBaseButton
              v-if="siteConfig.contact.emailHref"
              :href="siteConfig.contact.emailHref"
              variant="secondary-dark"
            >
              Écrire directement
            </UiBaseButton>
            <span v-else class="font-mono text-xs text-grey-light">
              E-mail : {{ siteConfig.contact.email }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
