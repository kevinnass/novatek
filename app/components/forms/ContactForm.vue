<script setup lang="ts">
import { siteConfig } from '~/data/site'

const { form, fieldErrors, status, serverMessage, budgetOptions, submit } = useContactForm()
</script>

<template>
  <form class="space-y-6" novalidate @submit.prevent="submit">
    <div class="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label for="contact-website">Site web</label>
      <input
        id="contact-website"
        v-model="form.website"
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
      >
    </div>

    <div class="grid gap-6 sm:grid-cols-2">
      <div>
        <label for="contact-name" class="block text-sm font-medium text-ink">
          Nom complet <span class="text-blue" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          v-model="form.name"
          type="text"
          name="name"
          required
          autocomplete="name"
          :aria-invalid="Boolean(fieldErrors.name)"
          :aria-describedby="fieldErrors.name ? 'contact-name-error' : undefined"
          class="mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-ink transition-colors placeholder:text-grey focus:border-blue focus:outline-none"
          :class="fieldErrors.name ? 'border-red-600' : 'border-line-light'"
          placeholder="Votre nom"
        >
        <p v-if="fieldErrors.name" id="contact-name-error" class="mt-1.5 text-xs text-red-700">
          {{ fieldErrors.name }}
        </p>
      </div>

      <div>
        <label for="contact-email" class="block text-sm font-medium text-ink">
          Adresse e-mail <span class="text-blue" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          v-model="form.email"
          type="email"
          name="email"
          required
          autocomplete="email"
          :aria-invalid="Boolean(fieldErrors.email)"
          :aria-describedby="fieldErrors.email ? 'contact-email-error' : undefined"
          class="mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-ink transition-colors placeholder:text-grey focus:border-blue focus:outline-none"
          :class="fieldErrors.email ? 'border-red-600' : 'border-line-light'"
          placeholder="vous@entreprise.fr"
        >
        <p v-if="fieldErrors.email" id="contact-email-error" class="mt-1.5 text-xs text-red-700">
          {{ fieldErrors.email }}
        </p>
      </div>
    </div>

    <div class="grid gap-6 sm:grid-cols-2">
      <div>
        <label for="contact-company" class="block text-sm font-medium text-ink">
          Entreprise (optionnel)
        </label>
        <input
          id="contact-company"
          v-model="form.company"
          type="text"
          name="company"
          autocomplete="organization"
          :aria-invalid="Boolean(fieldErrors.company)"
          :aria-describedby="fieldErrors.company ? 'contact-company-error' : undefined"
          class="mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-ink transition-colors placeholder:text-grey focus:border-blue focus:outline-none"
          :class="fieldErrors.company ? 'border-red-600' : 'border-line-light'"
          placeholder="Nom de votre structure"
        >
        <p
          v-if="fieldErrors.company"
          id="contact-company-error"
          class="mt-1.5 text-xs text-red-700"
        >
          {{ fieldErrors.company }}
        </p>
      </div>

      <div>
        <label for="contact-budget" class="block text-sm font-medium text-ink">
          Budget estimé <span class="text-blue" aria-hidden="true">*</span>
        </label>
        <select
          id="contact-budget"
          v-model="form.budget"
          name="budget"
          required
          :aria-invalid="Boolean(fieldErrors.budget)"
          :aria-describedby="fieldErrors.budget ? 'contact-budget-error' : undefined"
          class="mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-ink transition-colors focus:border-blue focus:outline-none"
          :class="fieldErrors.budget ? 'border-red-600' : 'border-line-light'"
        >
          <option value="" disabled>Sélectionner une fourchette</option>
          <option v-for="option in budgetOptions" :key="option" :value="option">
            {{ option }}
          </option>
        </select>
        <p v-if="fieldErrors.budget" id="contact-budget-error" class="mt-1.5 text-xs text-red-700">
          {{ fieldErrors.budget }}
        </p>
      </div>
    </div>

    <div>
      <label for="contact-message" class="block text-sm font-medium text-ink">
        Votre projet ou besoin <span class="text-blue" aria-hidden="true">*</span>
      </label>
      <textarea
        id="contact-message"
        v-model="form.message"
        name="message"
        rows="5"
        required
        :aria-invalid="Boolean(fieldErrors.message)"
        :aria-describedby="fieldErrors.message ? 'contact-message-error' : undefined"
        class="mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-ink transition-colors placeholder:text-grey focus:border-blue focus:outline-none"
        :class="fieldErrors.message ? 'border-red-600' : 'border-line-light'"
        placeholder="Contexte, objectif, délai souhaité..."
      />
      <p v-if="fieldErrors.message" id="contact-message-error" class="mt-1.5 text-xs text-red-700">
        {{ fieldErrors.message }}
      </p>
    </div>

    <div>
      <label class="flex items-start gap-3">
        <input
          id="contact-consent"
          v-model="form.consent"
          type="checkbox"
          name="consent"
          required
          :aria-invalid="Boolean(fieldErrors.consent)"
          :aria-describedby="fieldErrors.consent ? 'contact-consent-error' : undefined"
          class="mt-1 h-4 w-4 rounded border-line-light text-blue focus:ring-blue"
        >
        <span class="text-sm leading-relaxed text-grey-body">
          J’accepte que les informations saisies soient utilisées pour répondre à ma demande.
          <NuxtLink to="/politique-de-confidentialite" class="text-blue underline">
            Politique de confidentialité
          </NuxtLink>
          .
        </span>
      </label>
      <p v-if="fieldErrors.consent" id="contact-consent-error" class="mt-1.5 text-xs text-red-700">
        {{ fieldErrors.consent }}
      </p>
    </div>

    <div class="pt-2">
      <UiBaseButton type="submit" variant="primary" :disabled="status === 'submitting'">
        {{ status === 'submitting' ? 'Envoi en cours…' : 'Envoyer la demande' }}
      </UiBaseButton>
    </div>

    <div aria-live="polite" class="min-h-[24px]">
      <p
        v-if="status === 'success'"
        class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
      >
        {{ serverMessage }}
      </p>

      <p
        v-else-if="status === 'error'"
        class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
      >
        <template v-if="serverMessage && serverMessage !== 'error'">
          {{ serverMessage }}
        </template>
        <template v-else>
          L’envoi a échoué. Réessayez ou écrivez directement à
          <a
            v-if="siteConfig.contact.emailHref"
            :href="siteConfig.contact.emailHref"
            class="font-medium underline"
          >
            {{ siteConfig.contact.email }}
          </a>
          <span v-else class="font-mono">{{ siteConfig.contact.email }}</span
          >.
        </template>
      </p>
    </div>
  </form>
</template>
