<script setup lang="ts">
import { homePricingPreview } from '~/data/pricing'
import { siteConfig } from '~/data/site'
</script>

<template>
  <section class="section-pad border-t border-line-dark bg-ink text-white">
    <div class="container-novatek">
      <UiSectionHeading
        eyebrow="Tarifs"
        title="Des prix de départ, un devis ferme"
        subtitle="Chaque projet est différent. Les montants ci-dessous donnent un ordre de grandeur ; le devis est établi après un échange de 30 minutes et un brief écrit."
        surface="dark"
      />

      <div class="mt-12 grid gap-6 lg:grid-cols-3">
        <div
          v-for="(offer, index) in homePricingPreview"
          :key="offer.title"
          class="reveal"
          :data-reveal-delay="index * 60"
        >
          <CardsPricingCard
            :title="offer.title"
            :price="offer.price"
            :unit="offer.unit"
            :description="offer.description"
            :to="offer.to"
            cta-label="Voir l’offre"
            surface="dark"
          />
        </div>
      </div>

      <div
        class="mt-10 flex flex-col gap-4 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p class="text-[15px] text-white">
            Site vitrine ou petite application : 1 500 € · Audit et cadrage technique : 500 €.
          </p>
          <p class="mt-1 font-mono text-xs text-grey-light">
            {{ siteConfig.legal.vatMention }}.
          </p>
        </div>

        <UiArrowLink to="/tarifs" surface="dark">
          Voir tous les tarifs
        </UiArrowLink>
      </div>
    </div>
  </section>
</template>
