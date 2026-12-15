<script setup lang="ts">
import { siteConfig } from '~/data/site'

interface Props {
  open: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
}>()

const route = useRoute()
const panelRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

function handleKeydown(event: KeyboardEvent) {
  if (!props.open) return

  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
    return
  }

  if (event.key === 'Tab' && panelRef.value) {
    const focusables = Array.from(
      panelRef.value.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    )
    if (focusables.length === 0) return

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (!first || !last) return

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) {
      await nextTick()
      closeButtonRef.value?.focus()
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      ref="panelRef"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation principale"
      class="fixed inset-0 z-50 flex flex-col bg-ink px-6 py-6 text-white md:hidden"
    >
      <div class="flex items-center justify-between">
        <NuxtLink
          to="/"
          class="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
          @click="emit('close')"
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

        <button
          ref="closeButtonRef"
          type="button"
          aria-label="Fermer le menu"
          class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-dark text-white transition-colors hover:bg-white/5"
          @click="emit('close')"
        >
          <Icon name="lucide:x" class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Menu mobile" class="mt-12 flex flex-1 flex-col gap-3">
        <NuxtLink
          v-for="item in siteConfig.navigation"
          :key="item.to"
          :to="item.to"
          :aria-current="route.path === item.to || route.path.startsWith(`${item.to}/`) ? 'page' : undefined"
          class="rounded-card border border-transparent px-4 py-3.5 font-display text-2xl font-semibold transition-colors"
          :class="
            route.path === item.to || route.path.startsWith(`${item.to}/`)
              ? 'border-line-dark bg-ink-2 text-cyan'
              : 'text-white hover:bg-ink-2'
          "
          @click="emit('close')"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="border-t border-line-dark pt-6">
        <UiBaseButton to="/contact" class="w-full" @click="emit('close')">
          Discuter de votre projet
        </UiBaseButton>
      </div>
    </div>
  </Teleport>
</template>
