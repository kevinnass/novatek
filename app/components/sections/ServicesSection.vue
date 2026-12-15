<script setup lang="ts">
import { homeServices } from '~/data/services'
</script>

<template>
  <section class="section-pad border-t border-line-dark bg-ink text-white">
    <div class="container-novatek">
      <UiSectionHeading
        eyebrow="Ce que je fais"
        title="Trois façons de travailler ensemble"
        subtitle="Du cadrage d’un besoin à la maintenance d’un produit en production."
        surface="dark"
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
        <UiArrowLink to="/services" surface="dark">
          Voir toutes les offres et le cadrage
        </UiArrowLink>
      </div>
    </div>
  </section>
</template>
