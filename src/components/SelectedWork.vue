<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/portfolioContent'
import {
  forceRevealElements,
  markRevealVisible,
  prepareRevealElements,
} from '../composables/useScrollReveal'
import projectSystemPreview from '../assets/images/project-system-preview.svg'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const projectSubtitles = {
  'work-01': 'AI-Powered Gameplay Intelligence Platform',
  'work-02': 'Decision Analysis & Gameplay Diagnostics',
  'work-03': 'Data Collection & Workflow Systems',
}

const displayProjects = projects.slice(0, 3).map(p => ({
  ...p,
  subtitle: projectSubtitles[p.id] || null,
}))

const expandedId = ref(null)

function toggleProject(id) {
  expandedId.value = expandedId.value === id ? null : id
}

let triggers = []

onMounted(() => {
  const panels = document.querySelectorAll('#selected-work .work-project')

  panels.forEach((panel, i) => {
    const revealItems = panel.querySelectorAll('[data-reveal]')
    prepareRevealElements(revealItems, { y: 32 })

    if (prefersReducedMotion) {
      forceRevealElements(revealItems)
      gsap.set(revealItems, {
        autoAlpha: 1,
        y: 0,
        clearProps: 'transform',
      })
      return
    }

    const trigger = ScrollTrigger.create({
      trigger: panel,
      start: 'top 82%',
      onEnter() {
        gsap.fromTo(revealItems, {
          autoAlpha: 0,
          y: 28,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.70,
          stagger: 0.05,
          ease: 'power2.out',
          delay: i * 0.04,
          onComplete() {
            markRevealVisible(revealItems)
          },
        })
      },
      once: true,
    })

    triggers.push(trigger)
  })
})

onUnmounted(() => {
  triggers.forEach(t => t.kill())
})
</script>

<template>
  <div id="selected-work" aria-label="Selected work">
    <div
      v-for="project in displayProjects"
      :key="project.id"
      :id="project.id"
      class="work-project"
      :class="{ 'is-expanded': expandedId === project.id }"
    >
      <div
        class="work-project-inner"
        role="button"
        tabindex="0"
        :aria-expanded="expandedId === project.id"
        @click="toggleProject(project.id)"
        @keydown.enter="toggleProject(project.id)"
        @keydown.space.prevent="toggleProject(project.id)"
      >
        <!-- Number strip -->
        <span class="work-project-num" data-reveal>{{ project.num }}</span>

        <!-- Text column -->
        <div class="work-project-content">
          <div class="work-project-text" data-reveal>
            <h2 class="work-project-title">{{ project.title }}</h2>
            <p class="work-project-subtitle">{{ project.subtitle }}</p>
            <p class="work-project-desc">{{ project.descEn }}</p>
          </div>

          <div class="work-project-specs" data-reveal>
            <div class="work-project-spec">
              <span class="work-project-spec-label">Systems</span>
              <span class="work-project-spec-value">
                <span v-for="(tag, i) in project.tags" :key="tag">{{ tag }}<template v-if="i < project.tags.length - 1"> · </template></span>
              </span>
            </div>
            <div class="work-project-spec">
              <span class="work-project-spec-label">Stack</span>
              <span class="work-project-spec-value">{{ project.meta[0].text }}</span>
            </div>
            <div class="work-project-spec">
              <span class="work-project-spec-label">Status</span>
              <span class="work-project-spec-value">
                <span class="work-status-dot" aria-hidden="true"></span>
                {{ project.meta[1].text }}
              </span>
            </div>
          </div>

          <!-- Expandable detail -->
          <div class="work-project-detail">
            <p class="work-project-detail-text">{{ project.descZh }}</p>
            <span class="work-project-detail-hint">
              {{ expandedId === project.id ? 'Collapse' : 'Expand details' }}
            </span>
          </div>
        </div>
      </div>

      <!-- Ambient visual element -->
      <div
        class="work-project-visual"
        :class="`work-project-visual--${project.slug}`"
        aria-hidden="true"
      >
        <img class="work-project-preview" :src="projectSystemPreview" alt="">
      </div>
    </div>
  </div>
</template>
