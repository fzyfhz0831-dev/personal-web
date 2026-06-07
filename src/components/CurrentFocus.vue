<script setup>
import { ref } from 'vue'
import { useSectionReveal } from '../composables/useRevealAnimations'
import { profile, about, currentFocus } from '../data/portfolioContent'

const focusRef = ref(null)

useSectionReveal(focusRef, {
  y: 14,
  duration: 0.9,
  stagger: 0.07,
  start: 'top 82%',
})
</script>

<template>
  <section ref="focusRef" class="section" id="current-focus" aria-label="About and current focus">
    <div class="focus-inner">

      <!-- LEFT — About glass panel -->
      <div class="focus-about" data-reveal>
        <span class="focus-about-label">About</span>
        <p class="focus-about-name">{{ profile.name }}</p>
        <p class="focus-about-role">{{ profile.title }}</p>
        <div class="focus-about-rule" aria-hidden="true"></div>
        <p class="focus-about-text">{{ about.summaryEn }}</p>
      </div>

      <!-- RIGHT — Focus cards -->
      <div class="focus-body" data-reveal>
        <span class="focus-label">Current Focus</span>

        <div class="focus-grid">
          <article
            v-for="item in currentFocus"
            :key="item.id"
            class="focus-item"
          >
            <span class="focus-num">{{ item.id.split('-')[1] }}</span>
            <h3>{{ item.en }}</h3>
          </article>
        </div>
      </div>

    </div>
  </section>
</template>
