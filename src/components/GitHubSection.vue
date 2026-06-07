<script setup>
import { ref } from 'vue'
import { useSectionReveal } from '../composables/useRevealAnimations'
import { github, projects } from '../data/portfolioContent'

const openWorkRef = ref(null)
const copied = ref(false)
const hoveredProject = ref(null)

/* Show first 3 projects as mini cards */
const ghProjects = projects.slice(0, 3).map(p => ({
  id: p.id,
  title: p.title,
  desc: p.descEn,
  tags: p.tags.slice(0, 2),
  stack: p.meta[0].text,
}))

async function copyGitHubLink() {
  try {
    await navigator.clipboard.writeText(github.url)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch {
    window.open(github.url, '_blank', 'noopener')
  }
}

useSectionReveal(openWorkRef, {
  y: 14,
  duration: 0.8,
  stagger: 0.10,
  start: 'top 84%',
})
</script>

<template>
  <section ref="openWorkRef" class="section" id="open-work" aria-label="Built in public">
    <div class="open-inner">
      <span class="open-label" data-reveal>Built in Public</span>

      <h2 class="open-heading" data-reveal>Open process,<br>continuous iteration.</h2>

      <p class="open-desc" data-reveal>
        Selected experiments, product systems, and engineering workflows are developed openly through continuous iteration and technical exploration.
      </p>

      <!-- Project showcase cards -->
      <div class="open-projects" data-reveal>
        <div
          v-for="p in ghProjects"
          :key="p.id"
          class="open-project-card"
          @mouseenter="hoveredProject = p.id"
          @mouseleave="hoveredProject = null"
        >
          <div class="open-project-header">
            <span class="open-project-title">{{ p.title }}</span>
            <span class="open-project-stack">{{ p.stack }}</span>
          </div>
          <p class="open-project-desc" :class="{ visible: hoveredProject === p.id }">
            {{ p.desc }}
          </p>
          <div class="open-project-tags">
            <span v-for="tag in p.tags" :key="tag" class="open-project-tag">{{ tag }}</span>
          </div>
        </div>
      </div>

      <p class="open-desc-secondary" data-reveal>
        GitHub serves as an ongoing archive of systems, prototypes, product research, and implementation processes.
      </p>

      <div class="open-actions" data-reveal>
        <a
          :href="github.url"
          target="_blank"
          rel="noopener"
          class="open-cta"
        >View GitHub →</a>
        <button
          class="open-copy"
          :class="{ copied }"
          @click="copyGitHubLink"
          :aria-label="copied ? 'Link copied' : 'Copy GitHub link'"
        >
          <span class="open-copy-label">{{ copied ? 'Copied' : 'Copy link' }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
