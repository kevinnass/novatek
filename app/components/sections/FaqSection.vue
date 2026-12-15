<script setup lang="ts">
import { faqItems } from '~/data/faq'

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section class="section-pad border-t border-line-light bg-sand text-ink">
    <div class="container-novatek">
      <UiSectionHeading
        eyebrow="Questions fréquentes"
        title="Les questions à se poser avant de commencer"
        surface="light"
      />

      <div class="mt-12 divide-y divide-line-light border-y border-line-light">
        <div v-for="(item, index) in faqItems" :key="item.question" class="py-5">
          <button
            :id="`faq-btn-${index}`"
            type="button"
            class="flex w-full items-center justify-between gap-4 py-1 text-left font-display text-lg font-semibold text-ink transition-colors hover:text-blue sm:text-xl"
            :aria-expanded="openIndex === index"
            :aria-controls="`faq-panel-${index}`"
            @click="toggle(index)"
          >
            <span>{{ item.question }}</span>
            <Icon
              :name="openIndex === index ? 'lucide:minus' : 'lucide:plus'"
              class="h-5 w-5 shrink-0 text-blue"
              aria-hidden="true"
            />
          </button>

          <div
            v-show="openIndex === index"
            :id="`faq-panel-${index}`"
            role="region"
            :aria-labelledby="`faq-btn-${index}`"
            class="mt-3 pr-8 text-[15px] leading-relaxed text-grey-body"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
