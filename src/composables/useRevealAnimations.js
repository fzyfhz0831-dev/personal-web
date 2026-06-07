import { onMounted, onUnmounted, ref, provide, inject } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  forceRevealElements,
  markRevealVisible,
  prepareRevealElements,
  waitForRevealFonts,
} from './useScrollReveal'

const LENIS_KEY = Symbol('lenis')

let isScrollTriggerRegistered = false

function createCubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by

  const sampleX = t => ((ax * t + bx) * t + cx) * t
  const sampleY = t => ((ay * t + by) * t + cy) * t
  const sampleDerivativeX = t => (3 * ax * t + 2 * bx) * t + cx

  const solveX = x => {
    let t = x

    for (let i = 0; i < 8; i += 1) {
      const x2 = sampleX(t) - x
      if (Math.abs(x2) < 0.000001) return t

      const derivative = sampleDerivativeX(t)
      if (Math.abs(derivative) < 0.000001) break

      t -= x2 / derivative
    }

    let lower = 0
    let upper = 1
    t = x

    for (let i = 0; i < 12; i += 1) {
      const x2 = sampleX(t)
      if (Math.abs(x2 - x) < 0.000001) return t
      if (x > x2) lower = t
      else upper = t
      t = (upper + lower) / 2
    }

    return t
  }

  return progress => sampleY(solveX(progress))
}

const SNAPPY_REVEAL_EASE = createCubicBezier(0.22, 1, 0.36, 1)

function registerScrollTrigger() {
  if (isScrollTriggerRegistered) return
  gsap.registerPlugin(ScrollTrigger)
  isScrollTriggerRegistered = true
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function showImmediately(elements) {
  forceRevealElements(elements)
  gsap.set(elements, {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    clearProps: 'clipPath,scaleX,transformOrigin',
  })
}

export function useLenisScroll(options = {}) {
  const lenisRef = ref(null)
  let resizeTimer
  let removeLenisScrollListener
  const progress = ref(0)

  const tick = time => {
    if (lenisRef.value) {
      lenisRef.value.raf(time * 1000)
    }
  }

  const handleResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 250)
  }

  const handleAnchorClick = e => {
    const link = e.target.closest('a[href^="#"]')
    if (!link || !lenisRef.value) return

    const target = document.querySelector(link.getAttribute('href'))
    if (!target) return

    e.preventDefault()
    lenisRef.value.scrollTo(target, { offset: -20, duration: 1.2 })
  }

  onMounted(() => {
    if (prefersReducedMotion()) {
      document.documentElement.style.setProperty('--scroll-progress', '0')
      return
    }

    registerScrollTrigger()

    lenisRef.value = new Lenis({
      duration: 1.3,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 2,
      ...options,
    })

    removeLenisScrollListener = lenisRef.value.on('scroll', ({ scroll, limit }) => {
      ScrollTrigger.update()
      progress.value = limit > 0 ? scroll / limit : 0
      document.documentElement.style.setProperty(
        '--scroll-progress',
        progress.value.toFixed(4),
      )
    })

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('click', handleAnchorClick, { passive: false })
  })

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    document.removeEventListener('click', handleAnchorClick)
    clearTimeout(resizeTimer)

    if (typeof removeLenisScrollListener === 'function') {
      removeLenisScrollListener()
    }

    gsap.ticker.remove(tick)

    if (lenisRef.value) {
      lenisRef.value.destroy()
      lenisRef.value = null
    }
  })

  provide(LENIS_KEY, { lenisRef, progress })
  return { progress }
}

export function useLenis() {
  return inject(LENIS_KEY, { lenisRef: ref(null), progress: ref(0) })
}

export function useHeroReveal(heroRef) {
  let timeline
  let fallbackTimer
  let fallbackVisible = false

  onMounted(() => {
    const hero = heroRef.value
    if (!hero) return

    registerScrollTrigger()

    const nameLine1 = hero.querySelector('[data-reveal="name-1"]')
    const nameLine2 = hero.querySelector('[data-reveal="name-2"]')
    const title = hero.querySelector('[data-reveal="title"]')
    const headline = hero.querySelector('[data-reveal="headline"]')
    const roles = hero.querySelector('[data-reveal="roles"]')
    const rule = hero.querySelector('[data-reveal="rule"]')
    const meta = hero.querySelector('[data-reveal="meta"]')
    const browser = hero.querySelector('[data-reveal="browser"]')
    const float1 = hero.querySelector('[data-reveal="float-1"]')
    const float2 = hero.querySelector('[data-reveal="float-2"]')
    const float3 = hero.querySelector('[data-reveal="float-3"]')
    const scrollIndicator = hero.querySelector('[data-reveal="scroll"]')
    const revealItems = hero.querySelectorAll('[data-reveal]')

    prepareRevealElements(revealItems, { y: 18 })

    if (prefersReducedMotion()) {
      showImmediately(revealItems)
      return
    }

    fallbackTimer = window.setTimeout(() => {
      fallbackVisible = true
      showImmediately(revealItems)
    }, 3200)

    waitForRevealFonts(1000).then(() => {
      if (fallbackVisible || !hero.isConnected) return

      timeline = gsap.timeline({
        delay: 0.05,
        defaults: {
          ease: 'power2.out',
        },
        onComplete() {
          window.clearTimeout(fallbackTimer)
          markRevealVisible(revealItems)
          gsap.set(revealItems, {
            clearProps: 'clipPath,scaleX,transformOrigin',
          })
        },
      })

      timeline
        .fromTo(nameLine1, {
          autoAlpha: 0,
          y: 28,
          clipPath: 'inset(0 0 100% 0)',
        }, {
          autoAlpha: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.08,
          ease: 'power2.out',
        })
        .fromTo(nameLine2, {
          autoAlpha: 0,
          y: 28,
          clipPath: 'inset(0 0 100% 0)',
        }, {
          autoAlpha: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.0,
          ease: 'power2.out',
        }, '-=0.52')
        .fromTo(title, {
          autoAlpha: 0,
          y: 14,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
        }, '-=0.28')
        .fromTo(headline, {
          autoAlpha: 0,
          y: 16,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.96,
        }, '-=0.26')
        .fromTo(roles, {
          autoAlpha: 0,
          y: 12,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.88,
        }, '-=0.24')
        .fromTo(rule, {
          autoAlpha: 0,
          scaleX: 0,
          transformOrigin: 'left center',
        }, {
          autoAlpha: 1,
          scaleX: 1,
          duration: 0.84,
        }, '-=0.18')
        .fromTo(meta, {
          autoAlpha: 0,
          y: 10,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
        }, '-=0.18')
        .fromTo(browser, {
          autoAlpha: 0,
          y: 22,
          scale: 0.97,
        }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.0,
          ease: 'power2.out',
        }, '-=0.70')
        .fromTo(float1, {
          autoAlpha: 0,
          y: 12,
          scale: 0.94,
        }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.84,
        }, '-=0.40')
        .fromTo(float2, {
          autoAlpha: 0,
          y: 12,
          scale: 0.94,
        }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.84,
        }, '-=0.34')
        .fromTo(float3, {
          autoAlpha: 0,
          y: 12,
          scale: 0.94,
        }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.84,
        }, '-=0.34')
        .fromTo(scrollIndicator, {
          autoAlpha: 0,
        }, {
          autoAlpha: 1,
          duration: 0.9,
        }, '-=0.18')
    })
  })

  onUnmounted(() => {
    window.clearTimeout(fallbackTimer)

    if (timeline) {
      timeline.kill()
    }
  })
}

export function useSectionReveal(sectionRef, options = {}) {
  let trigger
  let tween

  const {
    y = 18,
    duration = 0.92,
    stagger = 0.08,
    start = 'top 76%',
    ease = 'power2.out',
  } = options

  onMounted(() => {
    const section = sectionRef.value
    if (!section) return

    registerScrollTrigger()

    const revealItems = section.querySelectorAll('[data-reveal]')
    prepareRevealElements(revealItems, { y })
    const resolvedEase = ease === 'snappy' ? SNAPPY_REVEAL_EASE : ease

    if (prefersReducedMotion()) {
      showImmediately(revealItems)
      return
    }

    trigger = ScrollTrigger.create({
      trigger: section,
      start,
      onEnter() {
        tween = gsap.fromTo(revealItems, {
          autoAlpha: 0,
          y,
        }, {
          autoAlpha: 1,
          y: 0,
          duration,
          stagger,
          ease: resolvedEase,
          onComplete() {
            markRevealVisible(revealItems)
          },
        })
      },
      once: true,
    })
  })

  onUnmounted(() => {
    if (tween) {
      tween.kill()
    }

    if (trigger) {
      trigger.kill()
    }
  })
}
