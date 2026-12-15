<script setup lang="ts">
import { serviceDetails } from '~/data/services'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const service = computed(() => serviceDetails.find((item) => item.slug === slug.value))

if (!service.value) {
  throw createError({ statusCode: 404, statusMessage: 'Service introuvable' })
}

const relatedServices = computed(() =>
  serviceDetails.filter((item) => service.value?.relatedSlugs.includes(item.slug))
)

useSeoMeta({
  title: () => service.value?.seoTitle ?? 'Service | NOVATEK',
  description: () => service.value?.seoDescription ?? '',
})

useBreadcrumbJsonLd(() => [
  { name: 'Accueil', path: '/' },
  { name: 'Services', path: '/services' },
  { name: service.value?.title ?? 'Service', path: `/services/${slug.value}` },
])

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.value?.title,
  description: service.value?.seoDescription,
  provider: {
    '@type': 'ProfessionalService',
    name: 'NOVATEK',
  },
  areaServed: {
    '@type': 'Country',
    name: 'France',
  },
}))
</script>

<template>
  <div v-if="service">
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <div class="mb-6">
          <UiArrowLink to="/services" surface="dark">
            Tous les services
          </UiArrowLink>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <span class="label-mono text-cyan">{{ service.eyebrow }}</span>
          <UiBaseBadge surface="dark" accent>{{ service.startingPrice }}</UiBaseBadge>
        </div>

        <h1 class="mt-4 max-w-3xl font-display font-semibold text-white">
          {{ service.title }}
        </h1>

        <p class="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-grey-light">
          {{ service.intro }}
        </p>

        <div class="mt-8">
          <UiBaseButton to="/contact" variant="primary">
            Discuter de votre projet
          </UiBaseButton>
        </div>
      </div>
    </section>

    <section class="section-pad border-t border-line-dark bg-ink text-white">
      <div class="container-novatek grid gap-12 lg:grid-cols-12">
        <div class="space-y-12 lg:col-span-8">
          <div>
            <p class="label-mono mb-2 text-cyan">Le besoin</p>
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              Le problème adressé
            </h2>
            <p class="mt-4 text-[1.0625rem] leading-relaxed text-grey-light">
              {{ service.problem }}
            </p>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Livrables</p>
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              Ce qui est livré
            </h2>
            <ul class="mt-5 space-y-3">
              <li
                v-for="item in service.deliverables"
                :key="item"
                class="flex items-start gap-3 rounded-xl border border-line-dark bg-ink-2 p-4 text-[15px] text-white"
              >
                <Icon
                  name="lucide:check"
                  class="mt-0.5 h-5 w-5 shrink-0 text-cyan"
                  aria-hidden="true"
                />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Déroulé</p>
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              Comment se déroule la mission
            </h2>
            <div class="mt-5 grid gap-4 sm:grid-cols-3">
              <UiBaseCard
                v-for="(step, idx) in service.process"
                :key="step.title"
                surface="dark"
              >
                <span class="label-mono text-cyan">0{{ idx + 1 }}</span>
                <h3 class="mt-2 font-display text-lg font-semibold text-white">
                  {{ step.title }}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-grey-light">
                  {{ step.detail }}
                </p>
              </UiBaseCard>
            </div>
          </div>

          <div>
            <p class="label-mono mb-2 text-cyan">Questions fréquentes</p>
            <h2 class="font-display text-2xl font-semibold text-white sm:text-3xl">
              Précisions sur cette offre
            </h2>
            <div class="mt-5 space-y-4">
              <UiBaseCard v-for="qa in service.faq" :key="qa.question" surface="dark">
                <h3 class="font-display text-lg font-semibold text-white">
                  {{ qa.question }}
                </h3>
                <p class="mt-2 text-[15px] leading-relaxed text-grey-light">
                  {{ qa.answer }}
                </p>
              </UiBaseCard>
            </div>
          </div>
        </div>

        <aside class="space-y-6 lg:col-span-4">
          <UiBaseCard surface="dark">
            <p class="label-mono text-cyan">Stack habituelle</p>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="tech in service.stack"
                :key="tech"
                class="rounded-md border border-line-dark bg-ink px-2.5 py-1 font-mono text-xs text-white/90"
              >
                {{ tech }}
              </li>
            </ul>
          </UiBaseCard>

          <UiBaseCard surface="dark">
            <p class="label-mono text-cyan">Offres associées</p>
            <ul class="mt-4 space-y-3">
              <li v-for="rel in relatedServices" :key="rel.slug">
                <UiArrowLink :to="`/services/${rel.slug}`" surface="dark">
                  {{ rel.title }}
                </UiArrowLink>
              </li>
            </ul>
          </UiBaseCard>
        </aside>
      </div>
    </section>

    <SectionsCtaSection />
  </div>
</template>
