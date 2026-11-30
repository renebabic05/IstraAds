<script setup>
import { onMounted, provide } from 'vue'
import { getContent } from './i18n/index.js'
import { reveal } from './reveal.js'
import HeroSection from './components/home/HeroSection.vue'
import ServicesSection from './components/home/ServicesSection.vue'
import ProcessSection from './components/home/ProcessSection.vue'
import IstraSection from './components/home/IstraSection.vue'
import SiteFooter from './components/home/SiteFooter.vue'

const props = defineProps({ lang: { type: String, default: 'hr' } })
// Jezik se ne mijenja bez novog učitavanja stranice.
provide('content', getContent(props.lang))

onMounted(reveal)
</script>

<template>
  <div class="istraads-landing">
    <main>
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <IstraSection />
    </main>
    <SiteFooter />
  </div>
</template>
