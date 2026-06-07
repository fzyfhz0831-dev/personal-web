<script setup>
import { ref } from 'vue'
import { useSectionReveal } from '../composables/useRevealAnimations'
import { techEnvironment } from '../data/portfolioContent'

const techRef = ref(null)
const categories = Object.entries(techEnvironment)

useSectionReveal(techRef, {
  y: 14,
  duration: 0.9,
  stagger: 0.08,
  start: 'top 82%',
})
</script>

<template>
  <section ref="techRef" class="section" id="tech-environment" aria-label="Technical environment">
    <div class="tech-inner">
      <span class="section-label" data-reveal>Technical Environment</span>

      <div class="tech-grid">
        <div
          v-for="[key, group] in categories"
          :key="key"
          class="tech-panel"
          :class="`tech-panel--${key}`"
          data-reveal
        >
          <span class="tech-panel-label">{{ group.label }}</span>
          <ul class="tech-list">
            <li
              v-for="item in group.items"
              :key="item"
              class="tech-item"
            >{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
