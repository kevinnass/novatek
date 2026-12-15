<script setup lang="ts">
import { siteConfig } from '~/data/site'

const route = useRoute()
const isMenuOpen = ref(false)
const menuTriggerRef = ref<HTMLButtonElement | null>(null)

function isActive(to: string): boolean {
  return route.path === to || route.path.startsWith(`${to}/`)
}

function closeMenu() {
  isMenuOpen.value = false
  nextTick(() => {
    menuTriggerRef.value?.focus()
  })
}

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  }
)
</script>

<template>
  <header class="sticky top-4 z-40 px-4 sm:px-6 lg:px-8">
    <div
      class="mx-auto flex h-16 max-w-container items-center justify-between rounded-card border border-line-dark bg-ink/85 px-4 backdrop-blur-md sm:px-6"
    >
      <NuxtLink
        to="/"
        class="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
        aria-label="NOVATEK — Retour à l'accueil"
      >
        <img
          src="/logo/symbole.png"
          alt=""
          width="28"
          height="28"
          class="h-7 w-7 object-contain"
        >
        <span>{{ siteConfig.brand }}</span>
      </NuxtLink>

      <nav aria-label="Navigation principale" class="hidden items-center gap-7 md:flex">
        <NuxtLink
          v-for="item in siteConfig.navigation"
          :key="item.to"
          :to="item.to"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          class="text-sm font-medium transition-colors duration-150"
          :class="isActive(item.to) ? 'text-cyan' : 'text-white/85 hover:text-white'"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="hidden items-center md:flex">
        <UiBaseButton to="/contact" class="!px-5 !py-2 text-sm">
          Discuter
        </UiBaseButton>
      </div>

      <button
        ref="menuTriggerRef"
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark text-white transition-colors hover:bg-white/5 md:hidden"
        aria-label="Ouvrir le menu"
        :aria-expanded="isMenuOpen"
        @click="isMenuOpen = true"
      >
        <Icon name="lucide:menu" class="h-5 w-5" aria-hidden="true" />
      </button>
    </div>

    <LayoutMobileMenu :open="isMenuOpen" @close="closeMenu" />
  </header>
</template>
