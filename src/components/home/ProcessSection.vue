<script setup>
import { inject } from 'vue'

const { t } = inject('content')
</script>

<template>
  <section class="process" id="kako-radimo" aria-labelledby="proces-naslov">
    <div class="container">
      <div class="section-heading">
        <span class="section-kicker">{{ t.process.kicker }}</span>
        <h2 id="proces-naslov">{{ t.process.title }}</h2>
      </div>
      <ol class="steps">
        <li v-for="([title, text], i) in t.process.steps" :key="i" class="step">
          <span class="step-num" aria-hidden="true">{{ i + 1 }}</span>
          <h3>{{ title }}</h3>
          <p>{{ text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
