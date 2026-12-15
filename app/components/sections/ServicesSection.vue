<script setup lang="ts">
import { homeServices } from '~/data/services'
</script>

<template>
  <section class="section-pad bg-sand text-ink">
    <div class="container-novatek">
      <UiSectionHeading
        eyebrow="Ce que je fais"
        title="Trois façons de travailler ensemble"
        subtitle="Du cadrage d’un besoin à la maintenance d’un produit en production."
        surface="light"
      />

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(service, index) in homeServices"
          :key="service.slug"
          class="reveal"
          :data-reveal-delay="index * 60"
        >
          <CardsServiceCard :service="service" />
        </div>
      </div>

      <div class="mt-10">
        <UiArrowLink to="/services" surface="light">
          Voir toutes les offres et le cadrage
        </UiArrowLink>
      </div>
    </div>
  </section>
</template>
