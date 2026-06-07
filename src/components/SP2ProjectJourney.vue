<script setup>
import { ref } from 'vue'
import { useSectionReveal } from '../composables/useRevealAnimations'
import { projectJourney } from '../data/portfolioContent'

const journeyRef = ref(null)

useSectionReveal(journeyRef, {
  y: 12,
  duration: 0.52,
  stagger: 0.04,
  start: 'top 88%',
  ease: 'snappy',
})
</script>

<template>
  <section ref="journeyRef" class="section" id="project-journey" aria-label="Project journey">
    <div class="journey-inner">

      <!-- Section header -->
      <div class="journey-header" data-reveal>
        <span class="section-label">{{ projectJourney.heading.en }}</span>
        <p class="journey-subtitle">{{ projectJourney.projectName }}</p>
      </div>

      <!-- Overview -->
      <div class="journey-overview" data-reveal>
        <p class="journey-overview-text">{{ projectJourney.overviewEn }}</p>
      </div>

      <!-- Timeline / Process flow -->
      <div class="journey-timeline">
        <div
          v-for="phase in projectJourney.phases"
          :key="phase.num"
          class="journey-step"
        >
          <div class="journey-step-node" aria-hidden="true" data-reveal>
            <span class="journey-step-dot"></span>
          </div>
          <div class="journey-step-card" data-reveal>
            <span class="journey-step-num">{{ phase.num }}</span>
            <h3 class="journey-step-title">{{ phase.titleEn }}</h3>
            <p class="journey-step-desc">{{ phase.descEn }}</p>
          </div>
        </div>
      </div>

      <!-- Outcomes -->
      <div class="journey-outcomes" data-reveal>
        <h4 class="journey-outcomes-label">{{ projectJourney.outcomes.headingEn }}</h4>
        <ul class="journey-outcomes-list">
          <li v-for="item in projectJourney.outcomes.items" :key="item.en">
            {{ item.en }}
          </li>
        </ul>
      </div>

    </div>
  </section>
</template>
