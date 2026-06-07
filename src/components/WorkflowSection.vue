<script setup>
import { ref } from 'vue'
import { useSectionReveal } from '../composables/useRevealAnimations'
import workflowDiagram from '../assets/images/workflow-diagram.svg'

const workflowRef = ref(null)

useSectionReveal(workflowRef, {
  y: 12,
  duration: 0.48,
  stagger: 0.045,
  start: 'top 84%',
})

const pipeline = [
  {
    step: '01',
    label: 'Research & Analysis',
    desc: 'Problem decomposition, data assessment, architecture survey',
    meta: ['Research', 'Analysis'],
  },
  {
    step: '02',
    label: 'System Architecture',
    desc: 'Component design, API contracts, data schema definition',
    meta: ['API', 'Schema'],
  },
  {
    step: '03',
    label: 'Rapid Prototyping',
    desc: 'Fast iteration, model evaluation, pipeline scaffolding',
    meta: ['Prototype', 'AI'],
  },
  {
    step: '04',
    label: 'Frontend Engineering',
    desc: 'Interactive UI, motion design, real-time data binding',
    meta: ['UI', 'JSON'],
  },
  {
    step: '05',
    label: 'Automation Infrastructure',
    desc: 'CI/CD pipelines, scheduled jobs, deployment orchestration',
    meta: ['Pipeline', 'Deploy'],
  },
  {
    step: '06',
    label: 'Iteration & Refinement',
    desc: 'Performance tuning, telemetry, continuous improvement',
    meta: ['Analytics', 'Optimize'],
  },
]
</script>

<template>
  <section ref="workflowRef" class="section" id="workflow" aria-label="Engineering pipeline">
    <div class="workflow-inner">
      <span class="section-label" data-reveal>Engineering Pipeline</span>

      <div class="workflow-layout">
        <div class="workflow-grid">
          <div
            v-for="item in pipeline"
            :key="item.step"
            class="workflow-card"
            data-reveal
          >
            <div class="workflow-card-accent" aria-hidden="true"></div>
            <div class="workflow-card-inner">
              <span class="workflow-card-num">{{ item.step }}</span>
              <h3 class="workflow-card-label">{{ item.label }}</h3>
              <p class="workflow-card-desc">{{ item.desc }}</p>
              <div class="workflow-card-tags">
                <span v-for="tag in item.meta" :key="tag" class="workflow-card-tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>

        <img
          class="workflow-illustration"
          :src="workflowDiagram"
          alt=""
          loading="lazy"
          decoding="async"
          data-reveal
        >
      </div>
    </div>
  </section>
</template>
