<script setup lang="ts">
import { siteConfig } from '~/data/site'
import { serviceDetails } from '~/data/services'
import { getCurrentYear } from '~/utils/format'

const currentYear = getCurrentYear()
</script>

<template>
  <footer class="relative overflow-hidden border-t border-line-dark bg-ink text-white">
    <UiNetworkPattern />

    <div class="container-novatek relative z-10 py-16 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-white"
          >
            <img
              src="/logo/symbole.png"
              alt=""
              width="30"
              height="30"
              class="h-7 w-7 object-contain"
            >
            <span>{{ siteConfig.brand }}</span>
          </NuxtLink>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-grey-light">
            {{ siteConfig.tagline }}
          </p>
          <p class="mt-4 text-sm text-grey-light">
            {{ siteConfig.legal.address }}
          </p>
          <p class="mt-2 font-mono text-xs text-grey-light">
            E-mail : {{ siteConfig.contact.email }}
          </p>
        </div>

        <div class="grid gap-8 sm:grid-cols-3 lg:col-span-8">
          <div>
            <p class="label-mono mb-4 text-cyan">Services</p>
            <ul class="space-y-2.5 text-sm">
              <li v-for="service in serviceDetails" :key="service.slug">
                <NuxtLink
                  :to="`/services/${service.slug}`"
                  class="text-grey-light transition-colors hover:text-white"
                >
                  {{ service.title }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div>
            <p class="label-mono mb-4 text-cyan">Studio</p>
            <ul class="space-y-2.5 text-sm">
              <li>
                <NuxtLink to="/realisations" class="text-grey-light transition-colors hover:text-white">
                  Réalisations
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/tarifs" class="text-grey-light transition-colors hover:text-white">
                  Tarifs
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/a-propos" class="text-grey-light transition-colors hover:text-white">
                  À propos
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/contact" class="text-grey-light transition-colors hover:text-white">
                  Contact
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div>
            <p class="label-mono mb-4 text-cyan">Légal & Liens</p>
            <ul class="space-y-2.5 text-sm">
              <li>
                <NuxtLink
                  to="/mentions-legales"
                  class="text-grey-light transition-colors hover:text-white"
                >
                  Mentions légales
                </NuxtLink>
              </li>
              <li>
                <NuxtLink
                  to="/politique-de-confidentialite"
                  class="text-grey-light transition-colors hover:text-white"
                >
                  Politique de confidentialité
                </NuxtLink>
              </li>
              <li v-for="social in siteConfig.socials" :key="social.label">
                <a
                  v-if="social.href"
                  :href="social.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-grey-light transition-colors hover:text-white"
                >
                  {{ social.label }}
                </a>
                <span v-else class="text-grey-light/70">
                  {{ social.label }} ({{ social.placeholder }})
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="mt-14 flex flex-col gap-3 border-t border-line-dark pt-8 text-xs text-grey-light sm:flex-row sm:items-center sm:justify-between"
      >
        <p>
          SIREN {{ siteConfig.legal.siren }} · SIRET {{ siteConfig.legal.siret }} · APE 6201Z ·
          {{ siteConfig.legal.vatMention }}
        </p>
        <p>© {{ currentYear }} {{ siteConfig.brand }}. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
</template>
