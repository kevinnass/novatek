<script setup lang="ts">
import { pricingOffers } from '~/data/pricing'
import { siteConfig } from '~/data/site'

useSeoMeta({
  title: 'Services — Développement web, SaaS et IA | NOVATEK',
  description:
    'Conseil, sites vitrines, applications web et SaaS, intégration IA, maintenance et renfort fullstack. Des prix lisibles, un devis ferme.',
})

useBreadcrumbJsonLd([
  { name: 'Accueil', path: '/' },
  { name: 'Services', path: '/services' },
])

const families: Array<'Démarrer' | 'Construire' | 'Durer'> = ['Démarrer', 'Construire', 'Durer']
</script>

<template>
  <div>
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <p class="label-mono mb-3 text-cyan">Offres</p>
        <h1 class="font-display font-semibold text-white">Services</h1>
        <p class="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light">
          Du cadrage à la maintenance, en passant par le développement et l’intégration de l’IA.
          Des offres structurées et des prix indicatifs clairs.
        </p>
      </div>
    </section>

    <section class="section-pad border-t border-line-dark bg-ink text-white">
      <div class="container-novatek space-y-16">
        <div v-for="family in families" :key="family">
          <div class="mb-8 border-b border-line-dark pb-4">
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              {{ family }}
            </h2>
          </div>

          <div class="grid gap-6 md:grid-cols-2">
            <UiBaseCard
              v-for="offer in pricingOffers.filter((o) => o.family === family)"
              :key="offer.id"
              surface="dark"
              interactive
              class="flex flex-col justify-between"
            >
              <div>
                <div class="mb-4 flex items-center justify-between gap-2">
                  <UiBaseBadge surface="dark" accent>
                    {{ offer.priceLabel }} · {{ offer.unitLabel }}
                  </UiBaseBadge>
                  <span class="font-mono text-xs text-grey-light">{{ offer.delivery }}</span>
                </div>

                <h3 class="font-display text-xl font-semibold text-white">
                  {{ offer.title }}
                </h3>
                <p class="mt-3 text-[15px] leading-relaxed text-grey-light">
                  {{ offer.description }}
                </p>

                <ul class="mt-5 space-y-2 border-t border-line-dark pt-4 text-sm text-grey-light">
                  <li v-for="item in offer.included" :key="item" class="flex gap-2">
                    <Icon
                      name="lucide:check"
                      class="mt-0.5 h-4 w-4 shrink-0 text-cyan"
                      aria-hidden="true"
                    />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <div class="mt-6 pt-4">
                <UiArrowLink
                  :to="offer.serviceSlug ? `/services/${offer.serviceSlug}` : '/contact'"
                  surface="dark"
                >
                  {{ offer.serviceSlug ? 'Voir le détail de l’offre' : 'Demander un cadrage' }}
                </UiArrowLink>
              </div>
            </UiBaseCard>
          </div>
        </div>

        <div
          class="flex flex-col gap-4 rounded-card border border-line-dark bg-ink-2 p-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p class="font-display text-lg font-semibold text-white">
              Vous avez un besoin précis ou hybride ?
            </p>
            <p class="mt-1 text-sm text-grey-light">
              {{ siteConfig.legal.vatMention }}. Un devis ferme est établi après un échange de 30
              minutes.
            </p>
          </div>
          <UiBaseButton to="/contact" variant="primary">
            Demander un devis
          </UiBaseButton>
        </div>
      </div>
    </section>

    <SectionsCtaSection />
  </div>
</template>
