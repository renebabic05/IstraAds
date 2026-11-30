<script setup>
import { inject } from 'vue'
import { homePath } from '../../i18n/index.js'
import LanguageSwitch from './LanguageSwitch.vue'

const { lang, t } = inject('content')
</script>

<template>
  <header class="topbar">
    <a class="brand" :href="homePath(lang)" :aria-label="t.header.home"><img class="brand-logo" src="/logo.webp" alt="" width="88" height="88"><span class="brand-name">IstraAds</span></a>
    <div class="top-actions">
      <LanguageSwitch />
      <a class="nav-link" href="#usluge">{{ t.header.services }} <span aria-hidden="true">↓</span></a>
    </div>
  </header>
</template>
