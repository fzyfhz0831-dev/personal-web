<script setup>
import { useLenis } from '../composables/useRevealAnimations'

const { progress } = useLenis()
</script>

<template>
  <div
    class="scroll-progress"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="Math.round(progress * 100)"
    :style="{ transform: `scaleX(${progress})` }"
  ></div>
</template>
