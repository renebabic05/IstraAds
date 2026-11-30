<script setup>
import { inject } from 'vue'
import { SERVICE_ICONS } from '../../data/icons.js'

const { t } = inject('content')
// Kartice su drugim redoslijedom od obrasca (Meta oglasi prije Google oglasa).
const icons = [0, 1, 2, 4, 3, 5, 6, 7, 8, 9].map((i) => SERVICE_ICONS[i])
</script>

<template>
  <section class="services" id="usluge" aria-labelledby="usluge-naslov">
    <div class="container">
      <div class="section-heading">
        <span class="section-kicker">{{ t.services.kicker }}</span>
        <h2 id="usluge-naslov">{{ t.services.title }}</h2>
        <p>{{ t.services.intro }}</p>
      </div>
      <div class="service-grid">
        <article v-for="([title, text], i) in t.services.cards" :key="i" class="service"><div class="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="icons[i]" /></svg></div><h3>{{ title }}</h3><p>{{ text }}</p></article>
      </div>
      <p class="mini-cta">{{ t.services.ctaText }} <a href="#kontakt">{{ t.services.ctaLink }}</a></p>
    </div>
  </section>
</template>
