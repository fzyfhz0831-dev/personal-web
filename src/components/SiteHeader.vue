<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const isScrolled = ref(false)
const isOnDark = ref(false)
const activeSection = ref('')

const SECTION_IDS = [
  'hero',
  'current-focus',
  'selected-work',
  'project-journey',
  'capabilities',
  'principles',
  'open-work',
  'contact',
]

let observer

function updateScrolledState() {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  updateScrolledState()
  window.addEventListener('scroll', updateScrolledState, { passive: true })

  /* Dark nav over graphite section */
  const openWorkSection = document.getElementById('open-work')
  if (openWorkSection && window.IntersectionObserver) {
    const darkObserver = new IntersectionObserver(entries => {
      isOnDark.value = entries.some(entry => entry.isIntersecting)
    }, { threshold: 0 })
    darkObserver.observe(openWorkSection)
  }

  /* Active section detection */
  const sections = SECTION_IDS.map(id => document.getElementById(id)).filter(Boolean)
  if (sections.length && window.IntersectionObserver) {
    observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length) {
          activeSection.value = visible[0].target.id
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )
    sections.forEach(s => observer.observe(s))
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrolledState)
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <header
    id="site-nav"
    class="site-nav"
    :class="{ scrolled: isScrolled, 'on-dark': isOnDark }"
    role="banner"
  >
    <span class="nav-logo" tabindex="0" role="link" aria-label="KaiSa Feng - Home">KF</span>
    <nav class="nav-sections" aria-label="Page sections">
      <a
        v-for="id in SECTION_IDS"
        :key="id"
        :href="`#${id}`"
        class="nav-dot"
        :class="{ active: activeSection === id }"
        :aria-label="id.replace(/-/g, ' ')"
        :aria-current="activeSection === id ? 'true' : undefined"
      ></a>
    </nav>
    <div class="nav-menu" tabindex="0" role="button" aria-label="Menu">
      <span>Menu</span>
      <span class="nav-menu-line" aria-hidden="true"></span>
    </div>
  </header>
</template>
