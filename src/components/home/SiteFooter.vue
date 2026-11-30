<script setup>
import { inject } from 'vue'
import { homePath, placePath, privacyPath } from '../../i18n/index.js'

// base: prazno na početnoj, a na lokalnim stranicama adresa početne (sidra vode na nju).
defineProps({ base: { type: String, default: '' } })
const { lang, t, locations, croatia } = inject('content')
const email = 'istraads@gmail.com'
</script>

<template>
  <footer>
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="footer-logo" :href="homePath(lang)" :aria-label="t.header.home"><img src="/logo.webp" alt="" width="64" height="64" loading="lazy"><strong>IstraAds</strong></a>
        <p>{{ t.footer.tagline }}</p>
      </div>
      <nav :aria-label="t.footer.explore">
        <h2>{{ t.footer.explore }}</h2>
        <ul>
          <li><a :href="base + '#usluge'">{{ t.footer.services }}</a></li>
          <li><a :href="base + '#kako-radimo'">{{ t.process.kicker }}</a></li>
          <li><a :href="base + '#marketing-istra'">{{ t.footer.cities }}</a></li>
          <li><a :href="base + '#cesta-pitanja'">{{ t.faq.title }}</a></li>
        </ul>
      </nav>
      <nav class="footer-places" :aria-label="t.footer.cities">
        <h2>{{ t.footer.cities }}</h2>
        <ul>
          <li v-for="place in [...locations, croatia]" :key="place.slug"><a :href="placePath(lang, place.slug)">{{ place.name }}</a></li>
        </ul>
      </nav>
      <div>
        <h2>{{ t.footer.contact }}</h2>
        <ul>
          <li><a :href="'mailto:' + email">{{ email }}</a></li>
          <li>{{ t.footer.region }}</li>
        </ul>
        <a class="footer-cta" :href="base + '#kontakt'">{{ t.footer.cta }} <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© 2026 IstraAds</span>
      <div class="footer-links"><a :href="privacyPath(lang)">{{ t.footer.privacy }}</a><a :href="privacyPath(lang) + '#kolacici'">{{ t.footer.cookies }}</a></div>
    </div>
  </footer>
</template>
