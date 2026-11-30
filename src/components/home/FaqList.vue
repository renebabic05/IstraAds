<script setup>
import { inject } from 'vue'

// <details> radi i bez JavaScripta, a odgovori ostaju u HTML-u za tražilice.
const { t } = inject('content')
</script>

<template>
  <h2 id="cesta-pitanja">{{ t.faq.title }}</h2>
  <div class="faq">
    <details v-for="n in 4" :key="n" name="faq" :open="n === 1">
      <summary><h3>{{ t.faq['q' + n] }}</h3></summary>
      <p v-if="n === 3">{{ t.faq.a3Before }} <a href="#kontakt">{{ t.faq.a3Link }}</a>{{ t.faq.a3After }}</p>
      <p v-else>{{ t.faq['a' + n] }}</p>
    </details>
  </div>
</template>
