<script setup lang="ts">
import { siteConfig } from '~/data/site'

useSeoMeta({
  title: 'Mentions légales | NOVATEK',
  description: 'Éditeur, hébergeur, propriété intellectuelle et informations légales de NOVATEK.',
})

useHead({
  meta: [{ name: 'robots', content: 'noindex, follow' }],
})
</script>

<template>
  <div>
    <section class="section-pad bg-ink text-white">
      <div class="container-novatek">
        <p class="label-mono mb-3 text-cyan">Informations réglementaires</p>
        <h1 class="font-display font-semibold text-white">Mentions légales</h1>
      </div>
    </section>

    <section class="section-pad border-t border-line-dark bg-ink text-white">
      <div class="container-novatek max-w-3xl space-y-10 text-[15px] leading-relaxed text-grey-light">
        <div>
          <h2 class="font-display text-2xl font-semibold text-white">1. Éditeur du site</h2>
          <ul class="mt-4 space-y-1.5">
            <li><strong class="text-white">Nom commercial :</strong> {{ siteConfig.brand }}</li>
            <li>
              <strong class="text-white">Exploitant :</strong> {{ siteConfig.founder.legalName }},
              {{ siteConfig.legal.status }}
            </li>
            <li>
              <strong class="text-white">Directeur de publication :</strong>
              {{ siteConfig.founder.legalName }}
            </li>
            <li>
              <strong class="text-white">Localisation :</strong> {{ siteConfig.legal.location }} —
              France
            </li>
            <li><strong class="text-white">SIREN :</strong> {{ siteConfig.legal.siren }}</li>
            <li><strong class="text-white">SIRET :</strong> {{ siteConfig.legal.siret }}</li>
            <li><strong class="text-white">Code APE :</strong> {{ siteConfig.legal.ape }}</li>
            <li>
              <strong class="text-white">Immatriculation :</strong>
              {{ siteConfig.legal.registration }}
            </li>
            <li><strong class="text-white">TVA :</strong> {{ siteConfig.legal.vatMention }}</li>
            <li><strong class="text-white">Contact :</strong> {{ siteConfig.contact.email }}</li>
          </ul>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">2. Hébergeur</h2>
          <ul class="mt-4 space-y-1.5">
            <li><strong class="text-white">Société :</strong> {{ siteConfig.legal.host.name }}</li>
            <li>
              <strong class="text-white">Adresse :</strong> {{ siteConfig.legal.host.address }}
            </li>
            <li>
              <strong class="text-white">Site web :</strong> {{ siteConfig.legal.host.website }}
            </li>
            <li>
              <strong class="text-white">Téléphone :</strong> {{ siteConfig.legal.host.phone }}
            </li>
          </ul>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">3. Propriété intellectuelle</h2>
          <p class="mt-3">
            L’ensemble des textes, visuels, logos, éléments graphiques et code source présents sur ce
            site sont la propriété exclusive de {{ siteConfig.brand }} / {{ siteConfig.founder.legalName }},
            sauf mention contraire. Toute reproduction, représentation ou diffusion sans autorisation
            préalable écrite est interdite.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">4. Responsabilité</h2>
          <p class="mt-3">
            Malgré le soin apporté à la rédaction et à la mise à jour des contenus,
            {{ siteConfig.brand }} ne peut garantir l’exactitude permanente des informations publiées.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">5. Liens externes</h2>
          <p class="mt-3">
            Les liens vers des sites tiers n’engagent pas la responsabilité de {{ siteConfig.brand }} ;
            leur contenu relève de la responsabilité de leurs éditeurs respectifs.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">
            6. Médiateur de la consommation
          </h2>
          <p class="mt-3">
            Conformément aux articles L.616-1 et R.616-1 du Code de la consommation, un dispositif de
            médiation de la consommation est prévu pour les clients particuliers :
            {{ siteConfig.legal.mediator }}.
          </p>
        </div>

        <div>
          <h2 class="font-display text-2xl font-semibold text-white">7. Droit applicable</h2>
          <p class="mt-3">Le présent site est régi par le droit français.</p>
        </div>
      </div>
    </section>
  </div>
</template>
