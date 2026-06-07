<script setup>
import { onMounted, onUnmounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import CurrentFocus from './components/CurrentFocus.vue'
import SelectedWork from './components/SelectedWork.vue'
import SP2ProjectJourney from './components/SP2ProjectJourney.vue'
import WorkflowSection from './components/WorkflowSection.vue'
import TechEnvironment from './components/TechEnvironment.vue'
import CapabilitiesSection from './components/CapabilitiesSection.vue'
import ProductPrinciples from './components/ProductPrinciples.vue'
import GitHubSection from './components/GitHubSection.vue'
import ContactSection from './components/ContactSection.vue'
import ScrollProgress from './components/ScrollProgress.vue'
import { useLenisScroll } from './composables/useRevealAnimations'

useLenisScroll()

/* ── Subtle background lighting ── */
let raf
let mouseX = 0.5
let mouseY = 0.5

function onMouseMove(e) {
  mouseX = e.clientX / window.innerWidth
  mouseY = e.clientY / window.innerHeight
}

function updateLighting() {
  const dx = (mouseX - 0.5) * 0.04
  const dy = (mouseY - 0.5) * 0.04
  document.documentElement.style.setProperty('--light-x', dx.toFixed(4))
  document.documentElement.style.setProperty('--light-y', dy.toFixed(4))
  raf = requestAnimationFrame(updateLighting)
}

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove, { passive: true })
  raf = requestAnimationFrame(updateLighting)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <ScrollProgress />
  <SiteHeader />
  <main id="scroll-container" role="main">
    <HeroSection />
    <CurrentFocus />
    <SelectedWork />
    <SP2ProjectJourney />
    <WorkflowSection />
    <TechEnvironment />
    <CapabilitiesSection />
    <ProductPrinciples />
    <GitHubSection />
    <ContactSection />
  </main>
</template>
