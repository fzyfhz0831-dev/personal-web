import { onMounted, onUnmounted } from 'vue'

const DEFAULT_REVEAL_Y = 12
const DEFAULT_FALLBACK_DELAY = 2600

function toArray(elements) {
  if (!elements) return []
  if (elements instanceof Element) return [elements]
  return Array.from(elements).filter(Boolean)
}

export function prepareRevealElements(elements, options = {}) {
  const { y = DEFAULT_REVEAL_Y } = options
  const offset = typeof y === 'number' ? `${y}px` : y

  toArray(elements).forEach(element => {
    element.classList.add('reveal')
    element.classList.remove('reveal--visible')
    element.style.setProperty('--reveal-y', offset)
  })
}

export function markRevealVisible(elements, options = {}) {
  const { stagger = 0 } = options

  toArray(elements).forEach((element, index) => {
    if (stagger > 0) {
      element.style.transitionDelay = `${(index * stagger).toFixed(3)}s`
    }

    element.classList.add('reveal--visible')
  })
}

export function forceRevealElements(elements) {
  toArray(elements).forEach(element => {
    element.classList.add('reveal', 'reveal--visible')
    element.style.opacity = '1'
    element.style.visibility = 'visible'
    element.style.transform = 'translate3d(0, 0, 0)'
  })
}

export function createRevealFallback(elements, delay = DEFAULT_FALLBACK_DELAY) {
  return window.setTimeout(() => {
    forceRevealElements(elements)
  }, delay)
}

export function waitForRevealFonts(maxWait = 900) {
  if (!document.fonts?.ready) return Promise.resolve()

  return Promise.race([
    document.fonts.ready.catch(() => {}),
    new Promise(resolve => window.setTimeout(resolve, maxWait)),
  ])
}

export function useScrollReveal(rootRef, options = {}) {
  const {
    selector = '[data-reveal], .reveal',
    y = DEFAULT_REVEAL_Y,
    rootMargin = '0px 0px -12% 0px',
    threshold = 0.08,
    stagger = 0.04,
    fallbackDelay = DEFAULT_FALLBACK_DELAY,
  } = options

  let observer
  let fallbackTimer

  onMounted(() => {
    const root = rootRef.value
    if (!root) return

    const elements = root.matches(selector)
      ? [root]
      : root.querySelectorAll(selector)

    prepareRevealElements(elements, { y })
    fallbackTimer = createRevealFallback(elements, fallbackDelay)

    if (!window.IntersectionObserver) return

    observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      window.clearTimeout(fallbackTimer)
      markRevealVisible(elements, { stagger })
      observer.disconnect()
    }, {
      rootMargin,
      threshold,
    })

    observer.observe(root)
  })

  onUnmounted(() => {
    window.clearTimeout(fallbackTimer)
    if (observer) observer.disconnect()
  })
}
