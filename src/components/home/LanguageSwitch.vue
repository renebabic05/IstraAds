<script setup>
import { inject } from 'vue'
import { LANGS, homePath } from '../../i18n/index.js'

const { lang, t } = inject('content')
const names = { hr: 'Hrvatski', en: 'English', it: 'Italiano' }
</script>

<template>
  <nav class="langs" :aria-label="t.header.language">
    <a v-for="code in LANGS" :key="code" :href="homePath(code)" :hreflang="code" :lang="code" :title="names[code]" :aria-current="code === lang ? 'true' : undefined">{{ code.toUpperCase() }}</a>
  </nav>
</template>
