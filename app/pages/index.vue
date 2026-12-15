<script setup lang="ts">
import { faqItems } from '~/data/faq'
import { siteConfig } from '~/data/site'

const config = useRuntimeConfig()
const baseUrl = config.public.siteUrl.replace(/\/$/, '')
const sameAsLinks = siteConfig.socials
  .map((item): string | null => item.href)
  .filter((href): href is string => typeof href === 'string')

useSeoMeta({
  title: 'NOVATEK — Développeur web, SaaS et IA sur mesure en Île-de-France',
  description:
    'Studio indépendant de développement web, SaaS et IA. Un interlocuteur unique, du cadrage à la mise en production. Basé à Leuville-sur-Orge, disponible partout en France.',
})

useJsonLd({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: siteConfig.brand,
      url: baseUrl,
      logo: `${baseUrl}/logo/symbole.png`,
      image: `${baseUrl}/og/novatek-og.png`,
      description: siteConfig.tagline,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '35 bis rue Hébert',
        postalCode: '91310',
        addressLocality: 'Leuville-sur-Orge',
        addressCountry: 'FR',
      },
      founder: {
        '@type': 'Person',
        name: siteConfig.founder.name,
        jobTitle: siteConfig.founder.role,
      },
      areaServed: {
        '@type': 'Country',
        name: 'France',
      },
      priceRange: '500 € – 9 000 €',
      ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
    },
    {
      '@type': 'Person',
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
      worksFor: {
        '@type': 'Organization',
        name: siteConfig.brand,
      },
      ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
})
</script>

<template>
  <div>
    <SectionsHeroSection />
    <SectionsTechStrip />
    <SectionsServicesSection />
    <SectionsWorkSection />
    <SectionsMethodSection />
    <SectionsPrinciplesSection />
    <SectionsPricingSection />
    <SectionsAboutSection />
    <SectionsFaqSection />
    <SectionsCtaSection />
  </div>
</template>
