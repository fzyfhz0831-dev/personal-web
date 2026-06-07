<script setup>
import { ref } from 'vue'
import { useSectionReveal, useLenis } from '../composables/useRevealAnimations'
import { availability, github } from '../data/portfolioContent'

const contactRef = ref(null)
const { lenisRef } = useLenis()

function scrollToTop() {
  const lenis = lenisRef?.value
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.0, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

useSectionReveal(contactRef, {
  y: 14,
  duration: 0.8,
  stagger: 0.08,
  start: 'top 84%',
})
</script>

<template>
  <section ref="contactRef" class="section" id="contact" aria-label="Contact">
    <div class="contact-inner">

      <!-- Glass panel -->
      <div class="contact-panel" data-reveal>
        <span class="contact-label">Contact</span>

        <h2 class="contact-heading">
          Available for selected<br>opportunities in:
        </h2>

        <div class="contact-opps">
          <span
            v-for="item in availability"
            :key="item"
            class="contact-opp"
          >{{ item }}</span>
        </div>

        <div class="contact-rule" aria-hidden="true"></div>

        <div class="contact-closing">
          <p class="contact-closing-primary">
            Available for selected collaborations and product opportunities.
          </p>
        </div>

        <div class="contact-links">
          <a
            :href="github.url"
            target="_blank"
            rel="noopener"
            class="contact-link"
          >GitHub</a>
        </div>
      </div>

      <!-- Back to top -->
      <button
        class="contact-back-top"
        @click="scrollToTop"
        aria-label="Scroll to top"
        data-reveal
      >
        <span class="contact-back-arrow" aria-hidden="true">&uarr;</span>
        <span class="contact-back-label">Back to top</span>
      </button>

    </div>
  </section>
</template>
