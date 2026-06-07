<script setup>
import { ref } from 'vue'
import { useHeroReveal } from '../composables/useRevealAnimations'
import { profile, github } from '../data/portfolioContent'
import heroProductPreview from '../assets/images/hero-product-preview.svg'

const heroRef = ref(null)

useHeroReveal(heroRef)

const contactEmail = 'fzyfhz0831@gmail.com'
</script>

<template>
  <section ref="heroRef" class="section" id="hero" aria-label="Introduction">
    <!-- Noise texture overlay -->
    <div class="hero-noise" aria-hidden="true"></div>

    <!-- Ambient floating orbs -->
    <div class="hero-ambient" aria-hidden="true">
      <div class="hero-orb hero-orb--1"></div>
      <div class="hero-orb hero-orb--2"></div>
      <div class="hero-ring hero-ring--1"></div>
      <div class="hero-ring hero-ring--2"></div>
    </div>

    <div class="hero-inner">
      <!-- LEFT — Identity -->
      <div class="hero-left">
        <h1 class="hero-name">
          <span class="hero-name-line" data-reveal="name-1">KAISA</span>
          <span class="hero-name-line hero-name-line--indent" data-reveal="name-2">FENG</span>
        </h1>

        <p class="hero-title" data-reveal="title">Independent Product Engineer</p>

        <p class="hero-headline" data-reveal="headline">{{ profile.tagline }}</p>

        <div class="hero-roles" data-reveal="roles">
          <span
            v-for="role in profile.roles"
            :key="role"
            class="hero-role-badge"
          >{{ role }}</span>
        </div>

        <div class="hero-rule" aria-hidden="true" data-reveal="rule"></div>

        <div class="hero-meta" data-reveal="meta">
          <a href="#selected-work" class="hero-link">Selected Work</a>
          <span class="hero-sep" aria-hidden="true"></span>
          <a :href="github.url" target="_blank" rel="noopener" class="hero-link">GitHub</a>
          <span class="hero-sep" aria-hidden="true"></span>
          <a :href="`mailto:${contactEmail}`" class="hero-link">Contact</a>
        </div>
      </div>

      <!-- RIGHT — Browser / Product visual -->
      <div class="hero-visual" aria-hidden="true">
        <!-- Browser window chrome -->
        <div class="hero-browser" data-reveal="browser">
          <div class="browser-chrome">
            <div class="browser-dots">
              <span></span><span></span><span></span>
            </div>
            <div class="browser-address">
              <svg class="browser-lock" width="10" height="12" viewBox="0 0 10 12" fill="none">
                <rect x="0.5" y="4.5" width="9" height="7" rx="1.5" stroke="currentColor"/>
                <path d="M2.5 4.5V3a2.5 2.5 0 0 1 5 0v1.5" stroke="currentColor" stroke-linecap="round"/>
              </svg>
              <span class="browser-url">kaisafeng.dev</span>
            </div>
          </div>
          <!-- Product visualization inside browser -->
          <div class="browser-content">
            <div class="browser-visual">
              <img
                class="hero-product-preview"
                :src="heroProductPreview"
                alt=""
                loading="eager"
                decoding="async"
              >
            </div>
          </div>
          <!-- Screen sheen -->
          <div class="browser-sheen" aria-hidden="true"></div>
        </div>

        <!-- Floating badges orbiting the browser -->
        <div class="hero-float hero-float--1" data-reveal="float-1">
          <div class="float-badge">
            <span class="float-badge-dot"></span>
            <span class="float-badge-label">AI Systems</span>
          </div>
        </div>
        <div class="hero-float hero-float--2" data-reveal="float-2">
          <div class="float-badge float-badge--accent">
            <span class="float-badge-dot float-badge-dot--live"></span>
            <span class="float-badge-label">Product Engineering</span>
          </div>
        </div>
        <div class="hero-float hero-float--3" data-reveal="float-3">
          <div class="float-badge">
            <span class="float-badge-dot"></span>
            <span class="float-badge-label">Full-Stack</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="scroll-indicator" aria-hidden="true" data-reveal="scroll">
      <span class="scroll-line"></span>
      <span class="scroll-text">Scroll</span>
    </div>
  </section>
</template>
