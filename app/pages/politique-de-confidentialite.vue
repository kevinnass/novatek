<script setup lang="ts">
import { siteConfig } from '~/data/site'

useSeoMeta({
  title: 'Politique de confidentialité | NOVATEK',
  description: 'Données collectées, finalités, durée de conservation et droits RGPD.',
})

useHead({
  meta: [{ name: 'robots', content: 'noindex, follow' }],
})
</script>

<template>
  <div>
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <p class="label-mono mb-3 text-cyan">Protection des données</p>
        <h1 class="font-display font-semibold text-white">Politique de confidentialité</h1>
      </div>
    </section>

    <section class="section-pad border-t border-line-dark bg-ink text-white">
      <div class="container-novatek max-w-3xl space-y-10 text-[15px] leading-relaxed text-grey-light">
        <div>
          <h2 class="font-display text-2xl font-semibold text-white">
            1. Responsable du traitement
          </h2>
          <p class="mt-3">
            {{ siteConfig.founder.legalName }} ({{ siteConfig.brand }}), basé en
            {{ siteConfig.legal.location }}. Contact : {{ siteConfig.contact.email }}.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">2. Données collectées</h2>
          <p class="mt-3">
            Via le formulaire de contact, les données suivantes sont collectées : nom, adresse
            e-mail, entreprise (optionnel), fourchette budgétaire et message.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">
            3. Finalités et base légale
          </h2>
          <p class="mt-3">
            Ces données sont utilisées exclusivement pour répondre à votre demande, établir un devis
            et assurer le suivi de la relation commerciale. La base légale est votre consentement
            lors de l’envoi du formulaire, ainsi que l’intérêt légitime pour le suivi commercial.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">
            4. Destinataires et sous-traitants
          </h2>
          <p class="mt-3">
            Les données sont destinées à {{ siteConfig.founder.legalName }} et transmises via le
            prestataire d’envoi d’e-mails {{ siteConfig.legal.emailProvider }}. Elles ne sont jamais
            revendues ni cédées à des tiers à des fins publicitaires.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">5. Durée de conservation</h2>
          <p class="mt-3">
            Les données issues du formulaire de contact sont conservées pendant 12 mois après le
            dernier échange, sauf obligation légale contraire. [À CONFIRMER]
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">6. Vos droits (RGPD)</h2>
          <p class="mt-3">
            Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation,
            d’opposition et de portabilité concernant vos données. Pour l’exercer, écrivez à
            {{ siteConfig.contact.email }}. Vous pouvez également déposer une réclamation auprès de
            la CNIL (cnil.fr).
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">
            7. Cookies et mesure d’audience
          </h2>
          <p class="mt-3">
            Ce site n’utilise aucun cookie publicitaire ni de traceur intrusif. Lorsque la mesure
            d’audience Plausible est activée, elle fonctionne sans cookie et sans collecte de données
            personnelles identifiantes.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">
            8. Transferts hors Union européenne
          </h2>
          <p class="mt-3">
            L’hébergement sur Vercel et l’envoi d’e-mails via Brevo peuvent impliquer des
            traitements encadrés par les clauses contractuelles types applicables. [À CONFIRMER]
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
