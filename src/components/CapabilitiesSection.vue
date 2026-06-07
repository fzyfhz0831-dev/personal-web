<script setup>
import { ref } from 'vue'
import { useSectionReveal } from '../composables/useRevealAnimations'

const capsRef = ref(null)

useSectionReveal(capsRef, {
  y: 20,
  duration: 0.92,
  stagger: 0.07,
  start: 'top 74%',
})
</script>

<template>
  <section ref="capsRef" class="section atmo-light" id="capabilities" aria-label="Capabilities">
    <div class="caps-inner">
      <div class="caps-header">
        <span class="section-label" data-reveal>Capabilities</span>
        <span class="section-label-zh zh" data-reveal>能力方向</span>
      </div>
      <div class="caps-grid">
        <div class="caps-item" data-reveal>
          <span class="caps-num">01</span>
          <div class="caps-text">
            <div class="caps-en">Product Engineering</div>
            <div class="caps-zh zh">产品工程</div>
          </div>
        </div>
        <div class="caps-item" data-reveal>
          <span class="caps-num">02</span>
          <div class="caps-text">
            <div class="caps-en">AI Infrastructure</div>
            <div class="caps-zh zh">AI 基础设施</div>
          </div>
        </div>
        <div class="caps-item" data-reveal>
          <span class="caps-num">03</span>
          <div class="caps-text">
            <div class="caps-en">Interactive Systems</div>
            <div class="caps-zh zh">交互系统</div>
          </div>
        </div>
        <div class="caps-item" data-reveal>
          <span class="caps-num">04</span>
          <div class="caps-text">
            <div class="caps-en">Automation Architecture</div>
            <div class="caps-zh zh">自动化架构</div>
          </div>
        </div>
        <div class="caps-item" data-reveal>
          <span class="caps-num">05</span>
          <div class="caps-text">
            <div class="caps-en">Frontend Design</div>
            <div class="caps-zh zh">前端设计</div>
          </div>
        </div>
        <div class="caps-item" data-reveal>
          <span class="caps-num">06</span>
          <div class="caps-text">
            <div class="caps-en">Backend Systems</div>
            <div class="caps-zh zh">后端系统</div>
          </div>
        </div>
        <div class="caps-item" data-reveal>
          <span class="caps-num">07</span>
          <div class="caps-text">
            <div class="caps-en">Creative Development</div>
            <div class="caps-zh zh">创意开发</div>
          </div>
        </div>
        <div class="caps-item" data-reveal>
          <span class="caps-num">08</span>
          <div class="caps-text">
            <div class="caps-en">Interface Motion</div>
            <div class="caps-zh zh">界面动效</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
