import { nextTick, onMounted, onUnmounted, watch } from 'vue'

export function useReveal(selector = '.reveal') {
  const route = useRoute()
  let observer: IntersectionObserver | null = null

  function revealElement(el: HTMLElement) {
    const delay = el.dataset.revealDelay
    if (delay) {
      el.style.transitionDelay = `${delay}ms`
    }
    el.classList.add('is-revealed')
    observer?.unobserve(el)
  }

  function observeElements() {
    if (typeof window === 'undefined') return

    observer?.disconnect()
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(`${selector}:not(.is-revealed)`)
    )

    if (elements.length === 0) return

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(revealElement)
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target as HTMLElement)
          }
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    )

    const viewportBottom = window.innerHeight + 40
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top <= viewportBottom) {
        revealElement(el)
      } else {
        observer?.observe(el)
      }
    })
  }

  onMounted(() => {
    nextTick(() => observeElements())
  })

  watch(
    () => route.fullPath,
    () => {
      nextTick(() => {
        requestAnimationFrame(() => observeElements())
      })
    }
  )

  onUnmounted(() => {
    observer?.disconnect()
    observer = null
  })
}
