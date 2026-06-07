<script setup>
import { ref } from 'vue'
import { useSectionReveal } from '../composables/useRevealAnimations'
import { principles } from '../data/portfolioContent'

const principlesRef = ref(null)

useSectionReveal(principlesRef, {
  y: 14,
  duration: 0.9,
  stagger: 0.08,
  start: 'top 84%',
})
</script>

<template>
  <section ref="principlesRef" class="section" id="principles" aria-label="Product principles">
    <div class="principles-inner">
      <span class="section-label" data-reveal>Principles</span>

      <div class="principles-panel" data-reveal>
        <ol class="principles-list">
          <li
            v-for="(principle, i) in principles"
            :key="i"
            class="principles-item"
          >
            <span class="principles-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="principles-text">{{ principle }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
