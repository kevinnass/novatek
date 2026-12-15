<script setup lang="ts">
import { siteConfig } from '~/data/site'

useSeoMeta({
  title: 'Contact — Discuter d’un projet web ou IA | NOVATEK',
  description:
    'Décrivez votre projet web, SaaS ou IA. Réponse sous 1 jour ouvré, premier échange de 30 minutes.',
})

useBreadcrumbJsonLd([
  { name: 'Accueil', path: '/' },
  { name: 'Contact', path: '/contact' },
])
</script>

<template>
  <div>
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <p class="label-mono mb-3 text-cyan">Premier échange</p>
        <h1 class="font-display font-semibold text-white">Parlons de votre projet</h1>
        <p class="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light">
          Décrivez le besoin en quelques lignes. Je vous réponds sous
          {{ siteConfig.contact.responseDelay }} avec une première lecture et, si c’est pertinent,
          une proposition de rendez-vous de 30 minutes.
        </p>
      </div>
    </section>

    <section class="section-pad border-t border-line-dark bg-ink text-white">
      <div class="container-novatek grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <UiBaseCard surface="dark">
            <FormsContactForm />
            <p class="mt-6 border-t border-line-dark pt-4 text-xs text-grey-light">
              Vos données servent uniquement à répondre à votre demande. Elles ne sont ni revendues
              ni utilisées pour du marketing.
            </p>
          </UiBaseCard>
        </div>

        <aside class="space-y-6 lg:col-span-4">
          <UiBaseCard surface="dark">
            <p class="label-mono text-cyan">Coordonnées directes</p>
            <div class="mt-4 space-y-4 text-sm text-grey-light">
              <div>
                <p class="font-medium text-white">E-mail</p>
                <a
                  v-if="siteConfig.contact.emailHref"
                  :href="siteConfig.contact.emailHref"
                  class="text-cyan underline"
                >
                  {{ siteConfig.contact.email }}
                </a>
                <p v-else class="font-mono text-xs">{{ siteConfig.contact.email }}</p>
              </div>

              <div>
                <p class="font-medium text-white">Localisation</p>
                <p>{{ siteConfig.legal.location }}</p>
                <p class="mt-1 text-xs">À distance partout en France, déplacements en Île-de-France.</p>
              </div>

              <div v-if="siteConfig.contact.bookingUrl" class="pt-2">
                <UiBaseButton :href="siteConfig.contact.bookingUrl" variant="secondary-dark">
                  Réserver un créneau de 30 min
                </UiBaseButton>
              </div>
            </div>
          </UiBaseCard>
        </aside>
      </div>
    </section>
  </div>
</template>
