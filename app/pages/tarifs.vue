<script setup lang="ts">
import { pricingOffers } from '~/data/pricing'
import { siteConfig } from '~/data/site'

useSeoMeta({
  title: 'Tarifs — Développement web et SaaS | NOVATEK',
  description:
    'Grille tarifaire indicative : audit 500 €, site vitrine 1 500 €, application web ou SaaS 9 000 €, intégration IA 2 000 €, TMA 70 €/mois, renfort 350 €/jour.',
})

useBreadcrumbJsonLd([
  { name: 'Accueil', path: '/' },
  { name: 'Tarifs', path: '/tarifs' },
])

const quoteSteps = [
  {
    step: '01',
    title: 'Échange de 30 minutes',
    description:
      'Nous faisons le point sur votre besoin, vos contraintes de délai et votre budget.',
  },
  {
    step: '02',
    title: 'Brief écrit',
    description:
      'Vous recevez un récapitulatif clair du périmètre retenu et des choix techniques.',
  },
  {
    step: '03',
    title: 'Proposition chiffrée',
    description:
      'Un devis ferme et détaillé par lots, avec un calendrier prévisionnel.',
  },
]
</script>

<template>
  <div>
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <p class="label-mono mb-3 text-cyan">Grille indicative</p>
        <h1 class="font-display font-semibold text-white">Tarifs</h1>
        <p class="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light">
          Des prix de départ lisibles, un devis ferme après cadrage. {{ siteConfig.legal.vatMention }}.
        </p>
      </div>
    </section>

    <section class="section-pad bg-sand text-ink">
      <div class="container-novatek">
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <UiBaseCard
            v-for="offer in pricingOffers"
            :key="offer.id"
            surface="light"
            class="flex flex-col justify-between"
          >
            <div>
              <span class="label-mono text-blue">{{ offer.family }}</span>
              <h2 class="mt-2 font-display text-xl font-semibold text-ink">
                {{ offer.title }}
              </h2>

              <div class="mt-4 flex items-baseline gap-2">
                <span class="font-display text-3xl font-bold text-ink">
                  {{ offer.priceLabel }}
                </span>
                <span class="font-mono text-xs uppercase tracking-[0.06em] text-grey-body">
                  {{ offer.unitLabel }}
                </span>
              </div>

              <p class="mt-4 text-[15px] leading-relaxed text-grey-body">
                {{ offer.description }}
              </p>

              <ul class="mt-5 space-y-2 border-t border-line-light pt-4 text-sm text-grey-body">
                <li v-for="item in offer.included" :key="item" class="flex gap-2">
                  <Icon
                    name="lucide:check"
                    class="mt-0.5 h-4 w-4 shrink-0 text-blue"
                    aria-hidden="true"
                  />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div class="mt-6 space-y-3 border-t border-line-light pt-4 text-xs text-grey-body">
              <p><strong>Délai :</strong> {{ offer.delivery }}</p>
              <p><strong>Règlement :</strong> {{ offer.paymentTerms }}</p>
              <div class="pt-2">
                <UiArrowLink :to="offer.ctaTo" surface="light">
                  Demander un devis
                </UiArrowLink>
              </div>
            </div>
          </UiBaseCard>
        </div>

        <div class="mt-16 grid gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <UiBaseCard surface="light" class="h-full">
              <p class="label-mono text-blue">Processus</p>
              <h2 class="mt-2 font-display text-2xl font-semibold text-ink">
                Comment se passe un devis
              </h2>

              <div class="mt-6 grid gap-6 sm:grid-cols-3">
                <div v-for="item in quoteSteps" :key="item.step">
                  <span class="label-mono text-blue">{{ item.step }}</span>
                  <h3 class="mt-2 font-display text-base font-semibold text-ink">
                    {{ item.title }}
                  </h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-grey-body">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </UiBaseCard>
          </div>

          <div class="lg:col-span-5">
            <UiBaseCard surface="light" class="h-full">
              <p class="label-mono text-blue">Périmètre</p>
              <h2 class="mt-2 font-display text-2xl font-semibold text-ink">
                Ce qui n’est pas inclus
              </h2>
              <p class="mt-4 text-[15px] leading-relaxed text-grey-body">
                Les licences tierces, les coûts d’hébergement, les prestations de design graphique
                avancées et les contenus rédactionnels ne sont pas inclus, sauf mention contraire au
                devis.
              </p>
              <p class="mt-3 font-mono text-xs text-grey-body">
                [À CONFIRMER: périmètre exact]
              </p>
              <p class="mt-4 border-t border-line-light pt-4 font-mono text-xs text-ink">
                {{ siteConfig.legal.vatMention }}
              </p>
            </UiBaseCard>
          </div>
        </div>
      </div>
    </section>

    <SectionsCtaSection />
  </div>
</template>
